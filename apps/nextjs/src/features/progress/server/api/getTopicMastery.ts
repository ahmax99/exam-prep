import 'server-only'
import { inCertification } from '@/features/catalog/lib/inCertification'
import { prisma } from '@/lib/prisma'
import { groupBy } from '@/utils/groupBy'

import { type MasteryCounts, tallyMastery } from '../../lib/mastery'

export interface TopicMastery extends MasteryCounts {
  topic: string
}

export const getTopicMastery = async (
  certSlug: string,
  examCode: string
): Promise<TopicMastery[]> => {
  const questions = await prisma.question.findMany({
    where: inCertification(certSlug, examCode),
    select: { topic: true, progress: { select: { state: true } } },
    orderBy: { topic: 'asc' }
  })

  return groupBy(questions, (question) => question.topic).map(
    ([topic, group]) => ({ topic, ...tallyMastery(group) })
  )
}
