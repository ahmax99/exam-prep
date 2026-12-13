import type { Prisma } from '@/lib/prisma'

// Questions in one certification, narrowed to one exam when a code is given.
export const inCertification = (
  certSlug: string,
  examCode?: string
): Prisma.QuestionWhereInput => ({
  exam: {
    certification: { slug: certSlug },
    ...(examCode !== undefined && { code: examCode })
  }
})
