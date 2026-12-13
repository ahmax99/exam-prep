import 'server-only'
import { orderByIds } from '@/features/drill/lib/orderByIds'
import { summarizeOutcomes } from '@/features/drill/lib/runOutcomes'
import { AppError } from '@/features/error/lib/AppError'
import { prisma } from '@/lib/prisma'

import {
  attemptSelect,
  revealSelect,
  runHeaderSelect,
  shuffleFor
} from './shared'

// Read-only: ending a run is finishRun's job, so opening a summary changes nothing.
export const getRunSummary = async ({
  runId,
  certSlug
}: {
  runId: string
  certSlug: string
}) => {
  const run = await prisma.drillRun.findFirst({
    where: { id: runId, certification: { slug: certSlug } },
    select: { ...runHeaderSelect, questionIds: true }
  })
  if (!run) throw new AppError('NOT_FOUND', 'Run not found')

  const attempts = await prisma.attempt.findMany({
    where: { runId },
    select: attemptSelect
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
      select: revealSelect
    }),
    prisma.question.findMany({
      where: { id: { in: skippedIds } },
      select: { id: true, objective: true, prompt: true }
    })
  ])

  const { questionIds, ...header } = run
  return {
    run: header,
    outcomes: summarizeOutcomes(questionIds, attempts),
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
