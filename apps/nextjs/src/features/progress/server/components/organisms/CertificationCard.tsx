import {
  Figure,
  MasteryBar,
  Numeric,
  Stat,
  StatGrid,
  Text
} from '@/components/atoms'
import type { CertificationSummary } from '@/features/catalog/server/api'
import type { CertificationMastery } from '@/features/progress/server/api'
import { CertificationCardFrame } from '@/features/progress/server/components/atoms/CertificationCardFrame'
import { CertificationHeading } from '@/features/progress/server/components/molecules/CertificationHeading'

interface CertificationCardProps {
  certification: CertificationSummary
  mastery: CertificationMastery | null
}

function CertificationCard({
  certification,
  mastery
}: Readonly<CertificationCardProps>) {
  const heading = (
    <CertificationHeading
      name={certification.name}
      vendor={certification.vendor}
    />
  )

  if (!mastery || mastery.total === 0) {
    return (
      <CertificationCardFrame>
        {heading}
        <Text size="sm">No questions imported yet</Text>
      </CertificationCardFrame>
    )
  }

  const { mastered, missed, unseen, masteryPercent, shaky, total, attempted } =
    mastery
  const href = `/${certification.slug}`

  if (attempted === 0) {
    return (
      <CertificationCardFrame href={href}>
        {heading}
        <Text size="sm" tone="muted">
          <Numeric>{total}</Numeric> questions · none attempted yet
        </Text>
      </CertificationCardFrame>
    )
  }

  return (
    <CertificationCardFrame href={href}>
      {heading}

      <div className="flex items-center gap-[18px]">
        <Figure size={26} value={`${masteryPercent}%`} />
        <MasteryBar
          animate
          className="h-2 flex-1"
          mastered={mastered}
          shaky={shaky}
          total={total}
          track="row"
        />
      </div>

      <StatGrid size="sm">
        <Stat label="Mastered" size="sm" swatch="success" value={mastered} />
        <Stat label="Shaky" size="sm" swatch="warning" value={shaky} />
        <Stat label="Missed" size="sm" value={missed} />
        <Stat label="Unseen" size="sm" value={unseen} />
      </StatGrid>
    </CertificationCardFrame>
  )
}

export { CertificationCard }
