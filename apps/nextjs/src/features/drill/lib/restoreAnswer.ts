import type { SelfGradeOutcome } from '@/features/drill/lib/answerPhase'
import type { AnswerVerdict } from '@/features/drill/schemas/answerVerdict.schema'
import type { QuestionType } from '@/lib/prisma'

export interface RestoredAnswer {
  selectedLetters: string[]
  fillInValue: string
  verdict: AnswerVerdict
  selfGradeOutcome: SelfGradeOutcome | null
}

interface StoredAttempt {
  isCorrect: boolean
  selfGraded: boolean
  response: string | null
}

// Rebuilds the card's answered state from a stored attempt, so going back to
// a question answered in an earlier session shows the same reveal as live.
export const restoreAnswer = (
  type: QuestionType,
  attempt: StoredAttempt,
  reveal: Omit<AnswerVerdict, 'verdict'>,
  toDisplay: (letters: readonly string[]) => string[]
): RestoredAnswer => {
  const response = attempt.response ?? ''
  const isChoice = type !== 'FILL_IN'
  const selfGradeOutcome: SelfGradeOutcome | null = attempt.selfGraded
    ? attempt.isCorrect
      ? 'had-it'
      : 'missed-it'
    : null

  // Only an unmatched fill-in reaches self-grading, so live it showed no-match.
  const verdict = attempt.selfGraded
    ? 'no-match'
    : attempt.isCorrect
      ? 'matched'
      : 'wrong'

  return {
    selectedLetters:
      isChoice && response.length > 0 ? toDisplay(response.split(',')) : [],
    fillInValue: isChoice ? '' : response,
    verdict: { verdict, ...reveal },
    selfGradeOutcome
  }
}
