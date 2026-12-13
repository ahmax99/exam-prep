import type { RestoredAnswer } from './restoreAnswer'

interface SessionQuestion {
  id: string
  earlierAnswer: RestoredAnswer | null
}

export interface DrillSession<Question extends SessionQuestion> {
  queue: Question[]
  startIndex: number
  // Questions before this index count as seen, so unanswered ones are skips.
  frontier: number
  initialAnswers: Record<string, RestoredAnswer>
}

/**
 * Where a drill picks up. A finished run reopens only to answer its skips;
 * an open run resumes at the requested question if it is still unanswered,
 * else at the first unanswered one. Null when nothing is left to answer.
 */
export const planDrillSession = <Question extends SessionQuestion>(
  questions: Question[],
  { isFinished, requestedId }: { isFinished: boolean; requestedId?: string }
): DrillSession<Question> | null => {
  const isAnswered = (question: Question) => question.earlierAnswer !== null
  const queue = isFinished
    ? questions.filter((question) => !isAnswered(question))
    : questions

  const requestedIndex = queue.findIndex(
    (question) => question.id === requestedId && !isAnswered(question)
  )
  const startIndex =
    requestedIndex === -1
      ? queue.findIndex((question) => !isAnswered(question))
      : requestedIndex
  if (startIndex === -1) return null

  const lastAnsweredIndex = queue.reduce(
    (last, question, index) => (isAnswered(question) ? index : last),
    -1
  )

  return {
    queue,
    startIndex,
    frontier: isFinished ? 0 : lastAnsweredIndex + 1,
    initialAnswers: Object.fromEntries(
      queue.flatMap((question) =>
        question.earlierAnswer ? [[question.id, question.earlierAnswer]] : []
      )
    )
  }
}
