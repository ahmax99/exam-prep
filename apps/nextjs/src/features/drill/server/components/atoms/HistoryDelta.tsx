import { cn } from '@/utils/mergeClass'

import type { HistoryRow } from '../../../lib/runHistory'

import { historyDeltaVariants } from './HistoryDelta.variants'

const deltaText = (delta: HistoryRow['delta']) => {
  if (!delta) return '—'
  if (delta.direction === 'even') return 'No change'
  return delta.direction === 'up'
    ? `+${delta.points} pts`
    : `−${Math.abs(delta.points)} pts`
}

interface HistoryDeltaProps {
  delta: HistoryRow['delta']
  className?: string
}

// A run's score change against the run before it, as a table cell.
function HistoryDelta({ delta, className }: Readonly<HistoryDeltaProps>) {
  return (
    <td
      aria-label={delta === null ? 'no previous run' : undefined}
      className={cn(
        historyDeltaVariants({ direction: delta?.direction ?? 'none' }),
        className
      )}
      data-slot="history-delta"
    >
      {deltaText(delta)}
    </td>
  )
}

export { HistoryDelta }
