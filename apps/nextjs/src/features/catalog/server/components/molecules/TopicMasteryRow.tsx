import {
  CategoryDot,
  ListRowLink,
  MasteryBar,
  Numeric,
  Text
} from '@/components/atoms'
import { drillHref } from '@/features/drill/lib/drillHref'
import type { TopicMastery } from '@/features/progress/server/api'
import type { CategoryColor } from '@/utils/categoryColor'

interface TopicMasteryRowProps {
  certSlug: string
  topic: TopicMastery
  color: CategoryColor
  isFirst: boolean
}

// One topic's mastery; the row drills that topic.
function TopicMasteryRow({
  certSlug,
  topic,
  color,
  isFirst
}: Readonly<TopicMasteryRowProps>) {
  return (
    <ListRowLink
      className="flex min-h-14 flex-wrap items-center gap-x-5 gap-y-2.5 px-[22px] py-3 sm:flex-nowrap sm:py-0"
      data-slot="topic-mastery-row"
      href={drillHref(certSlug, {
        scopeKind: 'TOPIC',
        scopeValue: topic.topic
      })}
      separator={isFirst ? 'none' : 'top'}
    >
      <CategoryDot color={color} />
      <Text as="span" className="min-w-0 flex-1 truncate" size="15px">
        {topic.topic}
      </Text>
      <MasteryBar
        className="order-last h-1.5 w-full sm:order-none sm:w-44"
        mastered={topic.mastered}
        shaky={topic.shaky}
        total={topic.total}
        track="row"
      />
      <Numeric
        aria-label={`${topic.mastered} of ${topic.total} mastered`}
        className="w-[62px] shrink-0 text-right"
        size="10px"
        tight
      >
        {topic.mastered}/{topic.total}
      </Numeric>
    </ListRowLink>
  )
}

export { TopicMasteryRow }
