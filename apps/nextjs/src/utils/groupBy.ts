// Groups rows by key, keeping the order each key first appears in.
export const groupBy = <Row>(
  rows: readonly Row[],
  keyOf: (row: Row) => string
): [string, Row[]][] => {
  const groups = new Map<string, Row[]>()
  for (const row of rows) {
    const key = keyOf(row)
    const group = groups.get(key)
    if (group) group.push(row)
    else groups.set(key, [row])
  }
  return [...groups.entries()]
}
