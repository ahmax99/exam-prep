import { inCertification } from '@/features/catalog/lib/inCertification'
import type { StartRunInput } from '@/features/drill/schemas/startRun.schema'
import type { MasteryState, Prisma } from '@/lib/prisma'

import { shuffle } from './shuffle'

type ScopeInput = Pick<StartRunInput, 'scopeKind' | 'scopeValue' | 'certSlug'>

// startRunSchema guarantees a scopeValue for every kind that reads one.
const SCOPE_FILTERS: Record<
  StartRunInput['scopeKind'],
  (scopeValue: string, certSlug: string) => Prisma.QuestionWhereInput
> = {
  CERT: (_scopeValue, certSlug) => inCertification(certSlug),
  EXAM: (examCode, certSlug) => inCertification(certSlug, examCode),
  TOPIC: (topic, certSlug) => ({ ...inCertification(certSlug), topic }),
  OBJECTIVE: (objective, certSlug) => ({
    ...inCertification(certSlug),
    objective
  }),
  // MISSED, SHAKY and UNSEEN are per exam so a drill never mixes two exams.
  MISSED: (examCode, certSlug) => ({
    ...inCertification(certSlug, examCode),
    progress: { state: 'WRONG' }
  }),
  SHAKY: (examCode, certSlug) => ({
    ...inCertification(certSlug, examCode),
    progress: { state: 'SHAKY' }
  }),
  UNSEEN: (examCode, certSlug) => ({
    ...inCertification(certSlug, examCode),
    progress: { is: null }
  }),
  // An empty scopeValue means bookmarks across every exam in the cert.
  BOOKMARKS: (examCode, certSlug) => ({
    ...inCertification(certSlug, examCode || undefined),
    bookmark: { isNot: null }
  })
}

export const buildScopeWhere = ({
  scopeKind,
  scopeValue,
  certSlug
}: ScopeInput): Prisma.QuestionWhereInput =>
  SCOPE_FILTERS[scopeKind](scopeValue, certSlug)

export interface QueueCandidate {
  id: string
  progress: { state: MasteryState } | null
}

// Weakest first (wrong, unseen, shaky, then mastered), shuffled within each
// band so a repeated drill never replays the bank's order.
export const orderQueue = (
  candidates: QueueCandidate[],
  limit: number,
  random: () => number = Math.random
): string[] => {
  const band = (state: MasteryState | null) =>
    shuffle(
      candidates.filter((c) => (c.progress?.state ?? null) === state),
      random
    )

  const preferred = [...band('WRONG'), ...band(null), ...band('SHAKY')]
  const ordered =
    preferred.length >= limit ? preferred : [...preferred, ...band('MASTERED')]

  return ordered.slice(0, limit).map((candidate) => candidate.id)
}
