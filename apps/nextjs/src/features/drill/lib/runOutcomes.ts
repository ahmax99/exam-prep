import { toPercent } from '@/utils/toPercent'

import { emptyOutcomeCounts, type OutcomeCounts, outcomeOf } from './outcome'

export interface RunOutcomes extends OutcomeCounts {
  skipped: number
  score: number
  total: number
  percent: number
}

export interface AttemptOutcome {
  questionId: string
  isCorrect: boolean
  selfGraded: boolean
}

export const summarizeOutcomes = (
  questionIds: string[],
  attempts: AttemptOutcome[]
): RunOutcomes => {
  const counts = emptyOutcomeCounts()
  for (const attempt of attempts) counts[outcomeOf(attempt)] += 1

  const total = questionIds.length
  const score = counts.rightFirstTry + counts.selfGraded

  return {
    ...counts,
    skipped: total - attempts.length,
    score,
    total,
    percent: toPercent(score, total)
  }
}

// "All misses in exam X" stays inside one exam: the one this run missed most in.
export const weakSpotsExamCode = (
  misses: { exam: { code: string } }[]
): string | null => {
  const counts = new Map<string, number>()
  for (const { exam } of misses)
    counts.set(exam.code, (counts.get(exam.code) ?? 0) + 1)

  let best: string | null = null
  for (const [code, count] of counts)
    if (best === null || count > (counts.get(best) ?? 0)) best = code
  return best
}

export const buildHeadline = (
  outcomes: RunOutcomes,
  scopeDescription: string
): string => {
  if (outcomes.total === 0)
    return `This run has no questions ${scopeDescription}.`

  const questionWord = outcomes.total === 1 ? 'question' : 'questions'

  if (outcomes.skipped === outcomes.total)
    return `You skipped all ${outcomes.total} ${questionWord} ${scopeDescription}.`

  const worked = `You worked through ${outcomes.total} ${questionWord} ${scopeDescription}.`
  if (outcomes.missed === 0) return `${worked} Nothing to revisit.`

  const missedWord = outcomes.missed === 1 ? 'One' : `${outcomes.missed}`
  return `${worked} ${missedWord} to revisit.`
}
