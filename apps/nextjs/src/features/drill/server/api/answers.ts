import 'server-only'
import { grade } from '@/features/drill/lib/grade'
import { nextMastery } from '@/features/drill/lib/mastery'
import type { SelfGradeInput } from '@/features/drill/schemas/selfGrade.schema'
import type { SubmitAnswerInput } from '@/features/drill/schemas/submitAnswer.schema'
import { AppError } from '@/features/error/lib/AppError'
import { Prisma, prisma } from '@/lib/prisma'

import { shuffleFor } from './shared'

const isUniqueViolation = (error: unknown) =>
  error instanceof Prisma.PrismaClientKnownRequestError &&
  error.code === 'P2002'

// Serializable so two answers to one question can't both build on the same
// old streak; the loser fails rather than miscounting mastery.
const writeAttempt = async (attempt: {
  runId: string
  questionId: string
  isCorrect: boolean
  response: string | null
  selfGraded: boolean
}) => {
  const { questionId, isCorrect } = attempt

  await prisma
    .$transaction(
      async (tx) => {
        const progress = await tx.questionProgress.findUnique({
          where: { questionId },
          select: { state: true, correctStreak: true }
        })
        const next = nextMastery(progress, isCorrect)
        const lastSeenAt = new Date()

        await tx.attempt.create({
          data: { id: `${attempt.runId}:${questionId}`, ...attempt }
        })
        await tx.questionProgress.upsert({
          where: { questionId },
          create: {
            questionId,
            ...next,
            timesSeen: 1,
            timesCorrect: isCorrect ? 1 : 0,
            lastSeenAt
          },
          update: {
            ...next,
            timesSeen: { increment: 1 },
            timesCorrect: { increment: isCorrect ? 1 : 0 },
            lastSeenAt
          }
        })
      },
      { isolationLevel: Prisma.TransactionIsolationLevel.Serializable }
    )
    .catch((error: unknown) => {
      if (isUniqueViolation(error))
        throw new AppError(
          'BAD_REQUEST',
          'This question was already answered in this run'
        )
      throw error
    })
}

// Loads the question only if it belongs to the run; both lookups run at once.
const findRunQuestion = async <Question>(
  runId: string,
  questionId: string,
  findQuestion: Promise<Question | null>
): Promise<Question> => {
  const [run, question] = await Promise.all([
    prisma.drillRun.findUnique({
      where: { id: runId },
      select: { questionIds: true }
    }),
    findQuestion
  ])
  if (!run) throw new AppError('NOT_FOUND', 'Run not found')
  if (!run.questionIds.includes(questionId))
    throw new AppError('BAD_REQUEST', 'Question is not part of this run')
  if (!question) throw new AppError('NOT_FOUND', 'Question not found')
  return question
}

export const submitAnswer = async ({
  runId,
  questionId,
  response
}: SubmitAnswerInput & { runId: string }) => {
  const question = await findRunQuestion(
    runId,
    questionId,
    prisma.question.findUnique({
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
  )

  // The learner answers in this run's shuffled letters; grade and store the bank's.
  const order = shuffleFor(runId, question)
  const bankResponse = Array.isArray(response)
    ? order.toOriginal(response)
    : response

  const verdict = grade(question, bankResponse)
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
    response: Array.isArray(bankResponse)
      ? bankResponse.join(',')
      : bankResponse,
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
  const question = await findRunQuestion(
    runId,
    questionId,
    prisma.question.findUnique({
      where: { id: questionId },
      select: { type: true }
    })
  )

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

  return { verdict: hadIt ? 'matched' : 'wrong', selfGraded: true } as const
}
