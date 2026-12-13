// Fisher-Yates over a copy; `random` returns [0, 1) like Math.random.
export const shuffle = <T>(
  items: readonly T[],
  random: () => number = Math.random
): T[] => {
  const result = [...items]
  for (let index = result.length - 1; index > 0; index--) {
    const swap = Math.floor(random() * (index + 1))
    const held = result[index] as T
    result[index] = result[swap] as T
    result[swap] = held
  }
  return result
}

// The same key always yields the same sequence (cyrb53 hash seeding mulberry32).
export const seededRandom = (key: string): (() => number) => {
  let h1 = 0xdeadbeef
  let h2 = 0x41c6ce57
  for (let index = 0; index < key.length; index++) {
    const code = key.charCodeAt(index)
    h1 = Math.imul(h1 ^ code, 2654435761)
    h2 = Math.imul(h2 ^ code, 1597334677)
  }
  let state = (h1 ^ Math.imul(h2, 16777619)) >>> 0

  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
