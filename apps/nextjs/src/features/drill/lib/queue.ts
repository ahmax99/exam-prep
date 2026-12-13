import type { StartRunInput } from '@/features/drill/schemas/startRun.schema'
import { AppError } from '@/features/error/lib/AppError'
import type { MasteryState, Prisma } from '@/lib/prisma'

import { shuffle } from './shuffle'

type ScopeInput = Pick<StartRunInput, 'scopeKind' | 'scopeValue' | 'certSlug'>

const requireScopeValue = (scopeKind: string, scopeValue: string): string => {
  if (scopeValue.length === 0)
    throw new AppError(
      'BAD_REQUEST',
      `scopeValue is required for scopeKind "${scopeKind}"`
    )
  return scopeValue
}

const SCOPE_WHERE_BUILDERS: Record<
  StartRunInput['scopeKind'],
  (scopeValue: string, certSlug: string) => Prisma.QuestionWhereInput
> = {
  CERT: (_scopeValue, certSlug) => ({
    exam: { certification: { slug: certSlug } }
  }),
  EXAM: (scopeValue, certSlug) => ({
    exam: {
      code: requireScopeValue('EXAM', scopeValue),
      certification: { slug: certSlug }
    }
  }),
  TOPIC: (scopeValue, certSlug) => ({
    topic: requireScopeValue('TOPIC', scopeValue),
    exam: { certification: { slug: certSlug } }
  }),
  OBJECTIVE: (scopeValue, certSlug) => ({
    objective: requireScopeValue('OBJECTIVE', scopeValue),
    exam: { certification: { slug: certSlug } }
  }),
  // MISSED and UNSEEN are per exam so a drill never mixes two exams.
  MISSED: (scopeValue, certSlug) => ({
    progress: { state: 'WRONG' },
    exam: {
      code: requireScopeValue('MISSED', scopeValue),
      certification: { slug: certSlug }
    }
  }),
  SHAKY: (scopeValue, certSlug) => ({
    progress: { state: 'SHAKY' },
    exam: {
      code: requireScopeValue('SHAKY', scopeValue),
      certification: { slug: certSlug }
    }
  }),
  UNSEEN: (scopeValue, certSlug) => ({
    progress: { is: null },
    exam: {
      code: requireScopeValue('UNSEEN', scopeValue),
      certification: { slug: certSlug }
    }
  }),
  // An empty scopeValue means bookmarks across every exam in the cert.
  BOOKMARKS: (scopeValue, certSlug) => ({
    bookmark: { isNot: null },
    exam: {
      ...(scopeValue.length > 0 && { code: scopeValue }),
      certification: { slug: certSlug }
    }
  })
}

export const buildScopeWhere = ({
  scopeKind,
  scopeValue,
  certSlug
}: ScopeInput): Prisma.QuestionWhereInput =>
  SCOPE_WHERE_BUILDERS[scopeKind](scopeValue, certSlug)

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
