import type { StartRunInput } from '@/features/drill/schemas/startRun.schema'

// Runs from before MISSED/UNSEEN were per exam stored the cert slug instead.
const examSuffix = (scopeValue: string, certSlug: string) =>
  scopeValue && scopeValue !== certSlug ? ` in exam ${scopeValue}` : ''

const SCOPE_DESCRIPTIONS: Record<
  StartRunInput['scopeKind'],
  (scopeValue: string, certSlug: string) => string
> = {
  CERT: () => 'across the full certification',
  EXAM: (scopeValue) => `in exam ${scopeValue}`,
  TOPIC: (scopeValue) => `in ${scopeValue}`,
  OBJECTIVE: (scopeValue) => `in objective ${scopeValue}`,
  MISSED: (scopeValue, certSlug) =>
    `from your weak spots${examSuffix(scopeValue, certSlug)}`,
  SHAKY: (scopeValue, certSlug) =>
    `you've got right only once${examSuffix(scopeValue, certSlug)}`,
  UNSEEN: (scopeValue, certSlug) =>
    `that were new to you${examSuffix(scopeValue, certSlug)}`,
  BOOKMARKS: (scopeValue) =>
    scopeValue
      ? `from your exam ${scopeValue} bookmarks`
      : 'from your bookmarks'
}

export const describeScope = (
  scopeKind: StartRunInput['scopeKind'],
  scopeValue: string,
  certSlug: string
): string => SCOPE_DESCRIPTIONS[scopeKind](scopeValue, certSlug)
