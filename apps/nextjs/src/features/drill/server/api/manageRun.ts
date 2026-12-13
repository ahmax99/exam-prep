import 'server-only'
import { shuffle } from '@/features/drill/lib/shuffle'
import { AppError } from '@/features/error/lib/AppError'
import { prisma } from '@/lib/prisma'

const requireRun = async (id: string) => {
  const run = await prisma.drillRun.findUnique({
    where: { id },
    select: { id: true }
  })
  if (!run) throw new AppError('NOT_FOUND', 'Run not found')
}

// Idempotent: ending a run that already ended keeps its first finish time.
export const finishRun = async (id: string) => {
  const { count } = await prisma.drillRun.updateMany({
    where: { id, finishedAt: null },
    data: { finishedAt: new Date() }
  })
  if (count === 0) await requireRun(id)
}

// A retry reshuffles the source run's questions; `missed` keeps only the ones
// answered wrong in it.
export const retryRun = async (id: string, only: 'all' | 'missed') => {
  const source = await prisma.drillRun.findUnique({
    where: { id },
    select: {
      scopeKind: true,
      scopeValue: true,
      questionIds: true,
      certificationId: true
    }
  })
  if (!source) throw new AppError('NOT_FOUND', 'Run not found')

  const missed =
    only === 'missed'
      ? new Set(
          (
            await prisma.attempt.findMany({
              where: { runId: id, isCorrect: false },
              select: { questionId: true }
            })
          ).map((attempt) => attempt.questionId)
        )
      : null
  const questionIds = missed
    ? source.questionIds.filter((questionId) => missed.has(questionId))
    : source.questionIds
  if (questionIds.length === 0)
    throw new AppError('BAD_REQUEST', 'This run has no missed questions')

  return prisma.drillRun.create({
    data: { ...source, questionIds: shuffle(questionIds) },
    select: { id: true }
  })
}

// Answers and mastery outlive the run: Attempt.runId is SetNull on delete.
export const deleteRun = async (id: string) => {
  const { count } = await prisma.drillRun.deleteMany({ where: { id } })
  if (count === 0) throw new AppError('NOT_FOUND', 'Run not found')
}
