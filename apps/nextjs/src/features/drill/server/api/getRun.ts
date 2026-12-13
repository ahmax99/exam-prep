import 'server-only'
import { orderByIds } from '@/features/drill/lib/orderByIds'
import { restoreAnswer } from '@/features/drill/lib/restoreAnswer'
import { AppError } from '@/features/error/lib/AppError'
import { prisma } from '@/lib/prisma'

import { attemptSelect, runHeaderSelect, shuffleFor } from './shared'

// A run's questions in run order, options shuffled as this run shows them,
// each with the answer already given in it (or null).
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
        progress: { select: { timesSeen: true } },
        bookmark: { select: { questionId: true } }
      }
    }),
    prisma.attempt.findMany({ where: { runId: id }, select: attemptSelect })
  ])

  const attemptByQuestionId = new Map(
    attempts.map((attempt) => [attempt.questionId, attempt])
  )

  const { questionIds, ...header } = run
  return {
    run: header,
    questions: orderByIds(questionIds, questions).map(
      ({
        correctLetters,
        answerDisplay,
        explanation,
        progress,
        bookmark,
        ...question
      }) => {
        const order = shuffleFor(id, { ...question, explanation })
        const attempt = attemptByQuestionId.get(question.id)
        return {
          ...question,
          options: order.arrange(question.options),
          timesSeen: progress?.timesSeen ?? 0,
          isBookmarked: bookmark !== null,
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
