import 'server-only'
import { RUN_HISTORY_LIMIT } from '@/features/drill/constants'
import type { StartRunInput } from '@/features/drill/schemas/startRun.schema'
import { prisma, type ScopeKind } from '@/lib/prisma'

import { runHeaderSelect } from './shared'

export interface RunHistoryEntry {
  id: string
  scopeKind: ScopeKind
  scopeValue: string
  startedAt: Date
  finishedAt: Date | null
  score: number
  answered: number
  total: number
}

// Without a scope, lists every run in the certification. A run nobody
// answered or finished is left out: it holds nothing to look back at.
export const getRunHistory = async ({
  certSlug,
  scope
}: {
  certSlug: string
  scope?: Pick<StartRunInput, 'scopeKind' | 'scopeValue'>
}): Promise<RunHistoryEntry[]> => {
  const runs = await prisma.drillRun.findMany({
    where: {
      certification: { slug: certSlug },
      ...scope,
      OR: [{ finishedAt: { not: null } }, { attempts: { some: {} } }]
    },
    orderBy: { startedAt: 'desc' },
    take: RUN_HISTORY_LIMIT,
    select: { ...runHeaderSelect, questionIds: true }
  })

  const counts = await prisma.attempt.groupBy({
    by: ['runId', 'isCorrect'],
    where: { runId: { in: runs.map((run) => run.id) } },
    _count: { _all: true }
  })
  const countFor = (runId: string, correctOnly: boolean) =>
    counts
      .filter((row) => row.runId === runId && (!correctOnly || row.isCorrect))
      .reduce((sum, row) => sum + row._count._all, 0)

  return runs.map(({ questionIds, ...run }) => ({
    ...run,
    score: countFor(run.id, true),
    answered: countFor(run.id, false),
    total: questionIds.length
  }))
}
