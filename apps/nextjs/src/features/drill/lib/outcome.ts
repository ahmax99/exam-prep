export type Outcome = 'rightFirstTry' | 'selfGraded' | 'missed'

export type OutcomeCounts = Record<Outcome, number>

export const emptyOutcomeCounts = (): OutcomeCounts => ({
  rightFirstTry: 0,
  selfGraded: 0,
  missed: 0
})

// A self-graded answer counts as known only when the learner said they had it.
export const outcomeOf = (attempt: {
  isCorrect: boolean
  selfGraded: boolean
}): Outcome => {
  if (!attempt.isCorrect) return 'missed'
  return attempt.selfGraded ? 'selfGraded' : 'rightFirstTry'
}
