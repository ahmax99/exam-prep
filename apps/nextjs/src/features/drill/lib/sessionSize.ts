const SESSION_SIZES = [10, 20, 40] as const

const DEFAULT_SESSION_SIZE = 20

// Size choices for a scope of `available` questions; `available` itself is "All".
export const sessionSizeChoices = (available: number): number[] => [
  ...SESSION_SIZES.filter((size) => size < available),
  available
]

export const defaultSessionSize = (
  available: number,
  requested: number | undefined
): number => {
  const choices = sessionSizeChoices(available)
  if (requested !== undefined && choices.includes(requested)) return requested
  return Math.min(DEFAULT_SESSION_SIZE, available)
}
