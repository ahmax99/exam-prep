import { Stat, StatGrid } from '@/components/atoms'
import type { RunOutcomes } from '@/features/drill/lib/runOutcomes'

interface OutcomeStatsProps {
  outcomes: RunOutcomes
  className?: string
}

// How each question in the run ended, as four counts.
function OutcomeStats({ outcomes, className }: Readonly<OutcomeStatsProps>) {
  return (
    <StatGrid className={className} size="lg">
      <Stat
        label="Correct"
        size="lg"
        swatch="success"
        value={outcomes.rightFirstTry}
      />
      <Stat
        label="Self-graded"
        size="lg"
        swatch="warning"
        value={outcomes.selfGraded}
      />
      <Stat
        label="Missed"
        size="lg"
        swatch="destructive"
        value={outcomes.missed}
      />
      <Stat
        label="Skipped"
        size="lg"
        swatch="neutral"
        value={outcomes.skipped}
      />
    </StatGrid>
  )
}

export { OutcomeStats }
