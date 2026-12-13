import { Figure, HeroCard, MicroLabel, Title } from '@/components/atoms'
import { drillHref } from '@/features/drill/lib/drillHref'
import type { DrillRecommendation } from '@/features/drill/lib/recommendation'
import { CtaPill } from '@/features/drill/server/components/atoms/CtaPill'

interface RecommendedDrillProps {
  certSlug: string
  recommendation: DrillRecommendation
  className?: string
}

const RecommendedDrill = ({
  certSlug,
  recommendation,
  className
}: Readonly<RecommendedDrillProps>) => {
  if (recommendation.available === 0) return null

  const href = drillHref(certSlug, {
    scopeKind: recommendation.scopeKind,
    scopeValue: recommendation.scopeValue
  })

  return (
    <HeroCard
      aria-label={`${recommendation.headline} — start a drill of ${recommendation.available} questions`}
      className={className}
      href={href}
      tone="brand"
    >
      <div className="min-w-0">
        <MicroLabel tone="brand">Recommended next</MicroLabel>
        <Title as="p" className="mt-3" size="2xl">
          {recommendation.headline}
        </Title>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <Figure
          size={60}
          suffix={`${recommendation.available === 1 ? 'question' : 'questions'} waiting`}
          value={recommendation.available}
        />
        <CtaPill>Start drill</CtaPill>
      </div>
    </HeroCard>
  )
}

export { RecommendedDrill }
