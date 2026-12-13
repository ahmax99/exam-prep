import {
  CategoryDot,
  ListRowLink,
  MasteryBar,
  Numeric,
  Text
} from '@/components/atoms'
import { drillHref } from '@/features/drill/lib/drillHref'
import type { CategoryColor } from '@/utils/categoryColor'

import type { WeakestObjective } from '../../api/getWeakestObjectives'

interface ObjectiveMasteryRowProps {
  certSlug: string
  objective: WeakestObjective
  color: CategoryColor
  isFirst: boolean
}

// One objective's mastery; the row drills that objective.
function ObjectiveMasteryRow({
  certSlug,
  objective,
  color,
  isFirst
}: Readonly<ObjectiveMasteryRowProps>) {
  return (
    <ListRowLink
      className="flex min-h-14 flex-wrap items-center gap-x-[18px] gap-y-2.5 px-[22px] py-3 sm:flex-nowrap sm:py-0"
      data-slot="objective-mastery-row"
      href={drillHref(certSlug, {
        scopeKind: 'OBJECTIVE',
        scopeValue: objective.objective
      })}
      separator={isFirst ? 'none' : 'top'}
    >
      <CategoryDot color={color} />
      <Numeric className="w-14 shrink-0" size="11px" tight>
        {objective.objective}
      </Numeric>
      <Text as="span" className="min-w-0 flex-1 truncate" size="15px">
        {objective.topic}
      </Text>
      <MasteryBar
        className="order-last h-1.5 w-full sm:order-none sm:w-28"
        mastered={objective.mastered}
        shaky={0}
        total={objective.total}
        track="row"
      />
      <Numeric className="w-12 shrink-0 text-right" size="11px" tight>
        {objective.masteryPercent}%
      </Numeric>
    </ListRowLink>
  )
}

export { ObjectiveMasteryRow }
