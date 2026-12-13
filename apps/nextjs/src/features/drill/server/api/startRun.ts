import 'server-only'
import { buildScopeWhere, orderQueue } from '@/features/drill/lib/queue'
import type { StartRunInput } from '@/features/drill/schemas/startRun.schema'
import { AppError } from '@/features/error/lib/AppError'
import { prisma } from '@/lib/prisma'

type ScopeInput = Pick<StartRunInput, 'scopeKind' | 'scopeValue' | 'certSlug'>

export const startRun = async (input: StartRunInput) => {
  const candidates = await prisma.question.findMany({
    where: buildScopeWhere(input),
    select: { id: true, progress: { select: { state: true } } },
    orderBy: [{ exam: { code: 'asc' } }, { number: 'asc' }]
  })

  const questionIds = orderQueue(candidates, input.limit ?? candidates.length)

  if (questionIds.length === 0)
    throw new AppError('NOT_FOUND', 'No questions match this scope')

  return prisma.drillRun.create({
    data: {
      scopeKind: input.scopeKind,
      scopeValue: input.scopeValue,
      questionIds,
      certification: { connect: { slug: input.certSlug } }
    },
    select: { id: true }
  })
}

// What the drill setup screen offers: how many questions the scope holds, and
// an unfinished run of the same scope that can be picked up instead.
export const getDrillSetup = async (input: ScopeInput) => {
  const [available, open] = await Promise.all([
    prisma.question.count({ where: buildScopeWhere(input) }),
    prisma.drillRun.findFirst({
      where: {
        scopeKind: input.scopeKind,
        scopeValue: input.scopeValue,
        certification: { slug: input.certSlug },
        finishedAt: null,
        attempts: { some: {} }
      },
      orderBy: { startedAt: 'desc' },
      select: {
        id: true,
        startedAt: true,
        questionIds: true,
        _count: { select: { attempts: true } }
      }
    })
  ])

  const resumable =
    open && open._count.attempts < open.questionIds.length
      ? {
          id: open.id,
          startedAt: open.startedAt,
          answered: open._count.attempts,
          total: open.questionIds.length
        }
      : null

  return { available, resumable }
}
