import 'server-only'
import {
  canShuffleOptions,
  optionShuffle
} from '@/features/drill/lib/optionShuffle'
import type { Prisma, QuestionType } from '@/lib/prisma'

export const runHeaderSelect = {
  id: true,
  scopeKind: true,
  scopeValue: true,
  startedAt: true,
  finishedAt: true
} as const satisfies Prisma.DrillRunSelect

export const attemptSelect = {
  questionId: true,
  isCorrect: true,
  selfGraded: true,
  response: true
} as const satisfies Prisma.AttemptSelect

// A question with everything needed to show its answer after the fact.
export const revealSelect = {
  id: true,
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
} as const satisfies Prisma.QuestionSelect

interface ShufflableQuestion {
  id: string
  type: QuestionType
  explanation: string
  options: { letter: string }[]
}

// The option order this run shows for a question.
export const shuffleFor = (runId: string, question: ShufflableQuestion) =>
  optionShuffle(
    runId,
    question.id,
    question.options.map((option) => option.letter),
    question.type !== 'FILL_IN' && canShuffleOptions(question.explanation)
  )
