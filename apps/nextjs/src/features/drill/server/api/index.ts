import 'server-only'
import { RUN_HISTORY_LIMIT } from '@/features/drill/constants'
import { grade, type Verdict } from '@/features/drill/lib/grade'
import { nextMastery } from '@/features/drill/lib/mastery'
import {
  canShuffleOptions,
  optionShuffle
} from '@/features/drill/lib/optionShuffle'
import { orderByIds } from '@/features/drill/lib/orderByIds'
import { buildScopeWhere, orderQueue } from '@/features/drill/lib/queue'
import { restoreAnswer } from '@/features/drill/lib/restoreAnswer'
import { shuffle } from '@/features/drill/lib/shuffle'
import {
  type AttemptOutcome,
  summarizeOutcomes
} from '@/features/drill/lib/summary'
import type { SelfGradeInput } from '@/features/drill/schemas/selfGrade.schema'
import type { StartRunInput } from '@/features/drill/schemas/startRun.schema'
import type { SubmitAnswerInput } from '@/features/drill/schemas/submitAnswer.schema'
import { AppError } from '@/features/error/lib/AppError'
import { prisma, type QuestionType, type ScopeKind } from '@/lib/prisma'

const runHeaderSelect = {
  id: true,
  scopeKind: true,
  scopeValue: true,
  startedAt: true,
  finishedAt: true
} as const

interface ShufflableQuestion {
  id: string
  type: QuestionType
  explanation: string
  options: { letter: string }[]
}

const shuffleFor = (runId: string, question: ShufflableQuestion) =>
  optionShuffle(
    runId,
    question.id,
    question.options.map((option) => option.letter),
    question.type !== 'FILL_IN' && canShuffleOptions(question.explanation)
  )

export const startRun = async (input: StartRunInput) => {
  const candidates = await prisma.question.findMany({
    where: buildScopeWhere(input),
    select: { id: true, progress: { select: { state: true } } },
    orderBy: [{ exam: { code: 'asc' } }, { number: 'asc' }]
  })

  const questionIds = orderQueue(candidates, input.limit ?? candidates.length)

  if (questionIds.length === 0)
    throw new AppError('NOT_FOUND', 'No questions match this scope')

  return prisma.drillRun.create({
    data: {
      scopeKind: input.scopeKind,
      scopeValue: input.scopeValue,
      questionIds,
      certification: { connect: { slug: input.certSlug } }
    },
    select: { id: true }
  })
}

// What the drill setup screen offers: how many questions the scope holds, and
// an unfinished run of the same scope that can be picked up instead.
export const getDrillSetup = async (
  input: Pick<StartRunInput, 'scopeKind' | 'scopeValue' | 'certSlug'>
) => {
  const [available, open] = await Promise.all([
    prisma.question.count({ where: buildScopeWhere(input) }),
    prisma.drillRun.findFirst({
      where: {
        scopeKind: input.scopeKind,
        scopeValue: input.scopeValue,
        certification: { slug: input.certSlug },
        finishedAt: null,
        attempts: { some: {} }
      },
      orderBy: { startedAt: 'desc' },
      select: {
        id: true,
        startedAt: true,
        questionIds: true,
        _count: { select: { attempts: true } }
      }
    })
  ])

  const resumable =
    open && open._count.attempts < open.questionIds.length
      ? {
          id: open.id,
          startedAt: open.startedAt,
          answered: open._count.attempts,
          total: open.questionIds.length
        }
      : null

  return { available, resumable }
}

export const getRun = async (id: string) => {
  const run = await prisma.drillRun.findUnique({
    where: { id },
    select: { ...runHeaderSelect, questionIds: true }
  })
  if (!run) throw new AppError('NOT_FOUND', 'Run not found')

  const [questions, attempts] = await Promise.all([
    prisma.question.findMany({
      where: { id: { in: run.questionIds } },
      select: {
        id: true,
        number: true,
        objective: true,
        topic: true,
        prompt: true,
        type: true,
        correctLetters: true,
        answerDisplay: true,
        explanation: true,
        options: {
          select: { letter: true, text: true },
          orderBy: { letter: 'asc' }
        },
        exam: { select: { code: true, title: true } },
        progress: { select: { timesSeen: true } },
        bookmark: { select: { questionId: true } }
      }
    }),
    prisma.attempt.findMany({
      where: { runId: id },
      select: {
        questionId: true,
        isCorrect: true,
        selfGraded: true,
        response: true
      }
    })
  ])

  const attemptByQuestionId = new Map(
    attempts.map((attempt) => [attempt.questionId, attempt])
  )

  const { questionIds, ...header } = run
  return {
    run: header,
    questions: orderByIds(questionIds, questions).map(
      ({ correctLetters, answerDisplay, explanation, ...question }) => {
        const order = shuffleFor(id, { ...question, explanation })
        const attempt = attemptByQuestionId.get(question.id)
        return {
          ...question,
          options: order.arrange(question.options),
          earlierAnswer: attempt
            ? restoreAnswer(
                question.type,
                attempt,
                {
                  correctLetters: order.toDisplay(correctLetters),
                  answerDisplay,
                  explanation
                },
                order.toDisplay
              )
            : null
        }
      }
    )
  }
}

const isUniqueViolation = (error: unknown) =>
  error instanceof Error && 'code' in error && error.code === 'P2002'

const toResponseText = (response: string | string[]) =>
  Array.isArray(response) ? response.join(',') : response

const writeAttempt = async (params: {
  runId: string
  questionId: string
  isCorrect: boolean
  response: string | null
  selfGraded: boolean
}) => {
  const progress = await prisma.questionProgress.findUnique({
    where: { questionId: params.questionId },
    select: { state: true, correctStreak: true }
  })
  const next = nextMastery(progress, params.isCorrect)
  const lastSeenAt = new Date()

  await prisma
    .$transaction([
      prisma.attempt.create({
        data: {
          id: `${params.runId}:${params.questionId}`,
          runId: params.runId,
          questionId: params.questionId,
          isCorrect: params.isCorrect,
          response: params.response,
          selfGraded: params.selfGraded
        }
      }),
      prisma.questionProgress.upsert({
        where: { questionId: params.questionId },
        create: {
          questionId: params.questionId,
          state: next.state,
          correctStreak: next.correctStreak,
          timesSeen: 1,
          timesCorrect: params.isCorrect ? 1 : 0,
          lastSeenAt
        },
        update: {
          state: next.state,
          correctStreak: next.correctStreak,
          timesSeen: { increment: 1 },
          timesCorrect: { increment: params.isCorrect ? 1 : 0 },
          lastSeenAt
        }
      })
    ])
    .catch((error: unknown) => {
      if (isUniqueViolation(error))
        throw new AppError(
          'BAD_REQUEST',
          'This question was already answered in this run'
        )
      throw error
    })
}

const requireRunQuestion = async (runId: string, questionId: string) => {
  const run = await prisma.drillRun.findUnique({
    where: { id: runId },
    select: { questionIds: true }
  })
  if (!run) throw new AppError('NOT_FOUND', 'Run not found')
  if (!run.questionIds.includes(questionId))
    throw new AppError('BAD_REQUEST', 'Question is not part of this run')
}

export const submitAnswer = async ({
  runId,
  questionId,
  response
}: SubmitAnswerInput & { runId: string }) => {
  await requireRunQuestion(runId, questionId)

  const question = await prisma.question.findUnique({
    where: { id: questionId },
    select: {
      id: true,
      type: true,
      correctLetters: true,
      acceptedAnswers: true,
      answerDisplay: true,
      explanation: true,
      options: { select: { letter: true } }
    }
  })
  if (!question) throw new AppError('NOT_FOUND', 'Question not found')

  // The learner answers in this run's shuffled letters; grade and store the bank's.
  const order = shuffleFor(runId, question)
  const bankResponse = Array.isArray(response)
    ? order.toOriginal(response)
    : response

  const verdict: Verdict = grade(question, bankResponse)
  const reveal = {
    verdict,
    correctLetters: order.toDisplay(question.correctLetters),
    answerDisplay: question.answerDisplay,
    explanation: question.explanation
  }

  if (verdict === 'no-match') return reveal

  await writeAttempt({
    runId,
    questionId,
    isCorrect: verdict === 'matched',
    response: toResponseText(bankResponse),
    selfGraded: false
  })

  return reveal
}

export const selfGrade = async ({
  runId,
  questionId,
  hadIt,
  response
}: SelfGradeInput & { runId: string }) => {
  await requireRunQuestion(runId, questionId)

  const question = await prisma.question.findUnique({
    where: { id: questionId },
    select: { type: true }
  })
  if (!question) throw new AppError('NOT_FOUND', 'Question not found')

  if (question.type !== 'FILL_IN')
    throw new AppError(
      'BAD_REQUEST',
      'Only a fill-in answer can be self-graded'
    )

  await writeAttempt({
    runId,
    questionId,
    isCorrect: hadIt,
    response: response ?? null,
    selfGraded: true
  })

  return { verdict: (hadIt ? 'matched' : 'wrong') as Verdict, selfGraded: true }
}

export interface RunHistoryEntry {
  id: string
  scopeKind: ScopeKind
  scopeValue: string
  startedAt: Date
  finishedAt: Date | null
  score: number
  answered: number
  total: number
}

// Without a scope, lists every run in the certification. A run nobody
// answered or finished is left out: opening a drill link creates one.
export const getRunHistory = async ({
  certSlug,
  scope
}: {
  certSlug: string
  scope?: Pick<StartRunInput, 'scopeKind' | 'scopeValue'>
}): Promise<RunHistoryEntry[]> => {
  const runs = await prisma.drillRun.findMany({
    where: {
      certification: { slug: certSlug },
      ...scope,
      OR: [{ finishedAt: { not: null } }, { attempts: { some: {} } }]
    },
    orderBy: { startedAt: 'desc' },
    take: RUN_HISTORY_LIMIT,
    select: { ...runHeaderSelect, questionIds: true }
  })

  const counts = await prisma.attempt.groupBy({
    by: ['runId', 'isCorrect'],
    where: { runId: { in: runs.map((run) => run.id) } },
    _count: { _all: true }
  })
  const countFor = (runId: string, correctOnly: boolean) =>
    counts
      .filter((row) => row.runId === runId && (!correctOnly || row.isCorrect))
      .reduce((sum, row) => sum + row._count._all, 0)

  return runs.map(({ questionIds, ...run }) => ({
    ...run,
    score: countFor(run.id, true),
    answered: countFor(run.id, false),
    total: questionIds.length
  }))
}

export const getRunSummary = async ({
  runId,
  certSlug
}: {
  runId: string
  certSlug: string
}) => {
  const inCert = { id: runId, certification: { slug: certSlug } }

  await prisma.drillRun.updateMany({
    where: { ...inCert, finishedAt: null },
    data: { finishedAt: new Date() }
  })

  const run = await prisma.drillRun.findFirst({
    where: inCert,
    select: { ...runHeaderSelect, questionIds: true }
  })
  if (!run) throw new AppError('NOT_FOUND', 'Run not found')

  const attempts = await prisma.attempt.findMany({
    where: { runId },
    select: {
      questionId: true,
      isCorrect: true,
      selfGraded: true,
      response: true
    }
  })

  const responseByQuestionId = new Map(
    attempts.map((attempt) => [attempt.questionId, attempt.response])
  )
  const missedIds = attempts
    .filter((attempt) => !attempt.isCorrect)
    .map((attempt) => attempt.questionId)
  const skippedIds = run.questionIds.filter(
    (questionId) => !responseByQuestionId.has(questionId)
  )

  const [missedQuestions, skippedQuestions] = await Promise.all([
    prisma.question.findMany({
      where: { id: { in: missedIds } },
      select: {
        id: true,
        number: true,
        objective: true,
        prompt: true,
        type: true,
        correctLetters: true,
        answerDisplay: true,
        explanation: true,
        options: {
          select: { letter: true, text: true },
          orderBy: { letter: 'asc' }
        },
        exam: { select: { code: true } }
      }
    }),
    prisma.question.findMany({
      where: { id: { in: skippedIds } },
      select: { id: true, objective: true, prompt: true }
    })
  ])

  const { questionIds, ...header } = run
  return {
    run: header,
    outcomes: summarizeOutcomes(
      questionIds,
      attempts satisfies AttemptOutcome[]
    ),
    misses: orderByIds(questionIds, missedQuestions).map((question) => {
      // Show letters as this run showed them, not the bank's.
      const order = shuffleFor(runId, question)
      const response = responseByQuestionId.get(question.id) ?? null
      return {
        ...question,
        options: order.arrange(question.options),
        correctLetters: order.toDisplay(question.correctLetters),
        response:
          response !== null && question.type !== 'FILL_IN'
            ? order.toDisplay(response.split(',')).join(',')
            : response
      }
    }),
    skipped: orderByIds(questionIds, skippedQuestions).map((question) => ({
      ...question,
      position: questionIds.indexOf(question.id) + 1
    }))
  }
}

// A retry reshuffles the source run's questions; `missed` keeps only the ones
// answered wrong in it.
export const retryRun = async (id: string, only: 'all' | 'missed') => {
  const source = await prisma.drillRun.findUnique({
    where: { id },
    select: {
      scopeKind: true,
      scopeValue: true,
      questionIds: true,
      certificationId: true
    }
  })
  if (!source) throw new AppError('NOT_FOUND', 'Run not found')

  const missed =
    only === 'missed'
      ? new Set(
          (
            await prisma.attempt.findMany({
              where: { runId: id, isCorrect: false },
              select: { questionId: true }
            })
          ).map((attempt) => attempt.questionId)
        )
      : null
  const questionIds = missed
    ? source.questionIds.filter((questionId) => missed.has(questionId))
    : source.questionIds
  if (questionIds.length === 0)
    throw new AppError('BAD_REQUEST', 'This run has no missed questions')

  return prisma.drillRun.create({
    data: { ...source, questionIds: shuffle(questionIds) },
    select: { id: true }
  })
}

// Answers and mastery outlive the run: Attempt.runId is SetNull on delete.
export const deleteRun = async (id: string) => {
  const { count } = await prisma.drillRun.deleteMany({ where: { id } })
  if (count === 0) throw new AppError('NOT_FOUND', 'Run not found')
}
