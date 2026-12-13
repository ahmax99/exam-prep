import { ListRow } from '@/components/atoms'
import {
  runDateFormatter,
  type HistoryRow
} from '@/features/drill/lib/runHistory'
import { HistoryDelta } from '@/features/drill/server/components/atoms/HistoryDelta'
import { RunStatus } from '@/features/drill/server/components/atoms/RunStatus'

interface RunHistoryRowProps {
  row: HistoryRow
  isFirst: boolean
}

// One run of the same scope, in the summary's history table.
function RunHistoryRow({ row, isFirst }: Readonly<RunHistoryRowProps>) {
  return (
    <ListRow
      active={row.isCurrent}
      aria-current={row.isCurrent ? 'true' : undefined}
      as="tr"
      data-slot="run-history-row"
      separator={isFirst ? 'none' : 'top'}
    >
      <td className="h-[46px] pl-[22px]">
        {runDateFormatter.format(row.startedAt)}
        {row.isCurrent && <span className="sr-only"> (current run)</span>}
      </td>
      <td className="h-[46px]">
        {row.score} / {row.total}
      </td>
      <td className="h-[46px]">{row.percent}%</td>
      <td className="h-[46px]">
        <RunStatus completion={row.completion} />
      </td>
      <HistoryDelta
        className="h-[46px] pr-[22px] text-right"
        delta={row.delta}
      />
    </ListRow>
  )
}

export { RunHistoryRow }
