import { Numeric } from '@/components/atoms'
import { ProgressBar } from '@/features/drill/client/components/atoms/ProgressBar'

interface DrillProgressCompactProps {
  position: number
  questionCount: number
  percent: number
}

// The run's progress in the card header, until the rail takes over at xl.
function DrillProgressCompact({
  position,
  questionCount,
  percent
}: Readonly<DrillProgressCompactProps>) {
  return (
    <div
      className="flex flex-1 items-center gap-3 xl:hidden"
      data-slot="drill-progress-compact"
    >
      <Numeric aria-hidden="true" size="13px">
        {position} / {questionCount}
      </Numeric>
      <ProgressBar className="max-w-24 flex-1" percent={percent} />
    </div>
  )
}

export { DrillProgressCompact }
