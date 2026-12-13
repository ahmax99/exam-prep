import {
  Figure,
  HeroCard,
  MasteryBar,
  MicroLabel,
  Numeric,
  Swatch
} from '@/components/atoms'
import { sumMastery } from '@/features/progress/lib/mastery'
import type { TopicMastery } from '@/features/progress/server/api'

interface OverallMasteryCardProps {
  topics: TopicMastery[]
  className?: string
}

const OverallMasteryCard = ({
  topics,
  className
}: Readonly<OverallMasteryCardProps>) => {
  const { mastered, shaky, total } = sumMastery(topics)

  return (
    <HeroCard
      aria-label="Overall mastery"
      as="section"
      className={className}
      tone="card"
    >
      <div>
        <MicroLabel>Overall mastery</MicroLabel>
        <Figure
          className="mt-3.5"
          size={40}
          suffix={`/ ${total}`}
          value={mastered}
        />
      </div>

      <div>
        <MasteryBar
          animate
          className="h-2"
          mastered={mastered}
          shaky={shaky}
          total={total}
        />
        <Numeric
          as="div"
          className="mt-3.5 flex gap-5"
          size="10px"
          tone="muted"
        >
          <span className="flex items-center gap-[7px]">
            <Swatch tone="success" />
            mastered {mastered}
          </span>
          <span className="flex items-center gap-[7px]">
            <Swatch tone="warning" />
            shaky {shaky}
          </span>
        </Numeric>
      </div>
    </HeroCard>
  )
}

export { OverallMasteryCard }
