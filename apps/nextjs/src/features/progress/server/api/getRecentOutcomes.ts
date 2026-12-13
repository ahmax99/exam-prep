import 'server-only'
import { inCertification } from '@/features/catalog/lib/inCertification'
import {
  emptyOutcomeCounts,
  type OutcomeCounts,
  outcomeOf
} from '@/features/drill/lib/outcome'
import { prisma } from '@/lib/prisma'

export const RECENT_OUTCOME_DAYS = 7

export const getRecentOutcomes = async (
  certSlug: string,
  days: number = RECENT_OUTCOME_DAYS
): Promise<OutcomeCounts> => {
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000)

  const groups = await prisma.attempt.groupBy({
    by: ['isCorrect', 'selfGraded'],
    where: { createdAt: { gte: since }, question: inCertification(certSlug) },
    _count: { _all: true }
  })

  const counts = emptyOutcomeCounts()
  for (const group of groups) counts[outcomeOf(group)] += group._count._all
  return counts
}
