import type { RunOutcomes } from '@/features/drill/lib/runOutcomes'
import { cn } from '@/utils/mergeClass'

const percentOf = (value: number, total: number) =>
  total === 0 ? 0 : (value / total) * 100

interface OutcomeBarProps {
  outcomes: RunOutcomes
  className?: string
}

// One bar split by how each question in the run ended. The stats under it
// carry the same numbers as text.
function OutcomeBar({ outcomes, className }: Readonly<OutcomeBarProps>) {
  const { rightFirstTry, selfGraded, missed, skipped, total } = outcomes

  return (
    <div
      aria-hidden="true"
      className={cn(
        'bg-row-border dark:bg-secondary flex h-2.5 overflow-hidden rounded-full',
        className
      )}
      data-slot="outcome-bar"
    >
      <span className="animate-om-grow flex w-full">
        <span
          className="bg-success"
          style={{ width: `${percentOf(rightFirstTry, total)}%` }}
        />
        <span
          className="bg-warning"
          style={{ width: `${percentOf(selfGraded, total)}%` }}
        />
        <span
          className="bg-destructive"
          style={{ width: `${percentOf(missed, total)}%` }}
        />
        <span
          className="bg-neutral"
          style={{ width: `${percentOf(skipped, total)}%` }}
        />
      </span>
    </div>
  )
}

export { OutcomeBar }
