import { seededRandom, shuffle } from './shuffle'

// Explanations like "option C is a trap" name letters; relabelling would break them.
const LETTER_REFERENCE =
  /(?<![\w-])[B-E](?![\w-])|\b(?:options?|answers?|choices?)\s+A\b|\(A\)|(?<![\w-])A (?:is|and|or|are)\b/

const stripInlineCode = (text: string) => text.replace(/`[^`]*`/g, '')

export const canShuffleOptions = (explanation: string) =>
  !LETTER_REFERENCE.test(stripInlineCode(explanation))

const displayLetter = (position: number) => String.fromCharCode(65 + position)

export interface OptionShuffle {
  // Original letters, in the order they are shown.
  order: string[]
  toDisplay: (letters: readonly string[]) => string[]
  toOriginal: (letters: readonly string[]) => string[]
  // Options in display order, relabelled A, B, C…
  arrange: <Option extends { letter: string }>(
    options: readonly Option[]
  ) => Option[]
}

/**
 * A stable per-run option order for one question. The learner sees letters
 * A, B, C… in shuffled order; grading and storage keep the bank's letters.
 */
export const optionShuffle = (
  runId: string,
  questionId: string,
  originalLetters: readonly string[],
  enabled: boolean
): OptionShuffle => {
  const sorted = [...originalLetters].sort()
  const order = enabled
    ? shuffle(sorted, seededRandom(`${runId}:${questionId}`))
    : sorted

  const originalToDisplay = new Map(
    order.map((letter, position) => [letter, displayLetter(position)])
  )
  const displayToOriginal = new Map(
    order.map((letter, position) => [displayLetter(position), letter])
  )
  const translate =
    (map: Map<string, string>) => (letters: readonly string[]) =>
      letters.map((letter) => map.get(letter.trim().toUpperCase()) ?? letter)

  const arrange = <Option extends { letter: string }>(
    options: readonly Option[]
  ): Option[] => {
    const byLetter = new Map(options.map((option) => [option.letter, option]))
    return order.flatMap((letter, position) => {
      const option = byLetter.get(letter)
      return option ? [{ ...option, letter: displayLetter(position) }] : []
    })
  }

  return {
    order,
    toDisplay: translate(originalToDisplay),
    toOriginal: translate(displayToOriginal),
    arrange
  }
}
