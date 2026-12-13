import 'server-only'
import { inCertification } from '@/features/catalog/lib/inCertification'
import { prisma, type QuestionType } from '@/lib/prisma'

export interface QuestionMix {
  fillIn: number
  singleAnswer: number
  multipleAnswer: number
}

export const getQuestionMix = async (
  certSlug: string,
  examCode: string
): Promise<QuestionMix> => {
  const groups = await prisma.question.groupBy({
    by: ['type'],
    where: inCertification(certSlug, examCode),
    _count: { _all: true }
  })

  const countOf = (type: QuestionType) =>
    groups.find((group) => group.type === type)?._count._all ?? 0

  return {
    fillIn: countOf('FILL_IN'),
    singleAnswer: countOf('SINGLE_ANSWER'),
    multipleAnswer: countOf('MULTIPLE_ANSWER')
  }
}
