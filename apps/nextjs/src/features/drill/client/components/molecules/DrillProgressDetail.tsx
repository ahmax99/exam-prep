import { Figure, MicroLabel, Numeric } from '@/components/atoms'
import { ProgressBar } from '@/features/drill/client/components/atoms/ProgressBar'

interface DrillProgressDetailProps {
  position: number
  questionCount: number
  percent: number
}

// The run's progress in the side rail: count, bar and percentage.
function DrillProgressDetail({
  position,
  questionCount,
  percent
}: Readonly<DrillProgressDetailProps>) {
  return (
    <div aria-hidden="true" data-slot="drill-progress-detail">
      <MicroLabel>Progress</MicroLabel>
      <Figure
        className="mt-3"
        size={34}
        suffix={`/ ${questionCount}`}
        value={position}
      />
      <ProgressBar className="mt-3.5 block" percent={percent} />
      <Numeric as="p" className="mt-2.5" size="10px" tone="muted">
        {percent}% complete
      </Numeric>
    </div>
  )
}

export { DrillProgressDetail }
