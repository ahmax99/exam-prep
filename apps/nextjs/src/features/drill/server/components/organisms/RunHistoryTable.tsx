import { ListHeader, ListHeaderCell, Numeric, Panel } from '@/components/atoms'
import type { HistoryRow } from '@/features/drill/lib/runHistory'
import { RunHistoryRow } from '@/features/drill/server/components/molecules/RunHistoryRow'

interface RunHistoryTableProps {
  rows: HistoryRow[]
}

function RunHistoryTable({ rows }: Readonly<RunHistoryTableProps>) {
  return (
    <Panel
      as="section"
      className="overflow-hidden"
      data-slot="run-history-table"
    >
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[640px] text-left">
          <thead>
            <ListHeader as="tr">
              <ListHeaderCell className="h-[38px] pl-[22px]">
                Started
              </ListHeaderCell>
              <ListHeaderCell className="h-[38px] w-[110px]">
                Score
              </ListHeaderCell>
              <ListHeaderCell className="h-[38px] w-[70px]">%</ListHeaderCell>
              <ListHeaderCell className="h-[38px] w-[130px]">
                Status
              </ListHeaderCell>
              <ListHeaderCell className="h-[38px] w-[110px] pr-[22px] text-right">
                Change
              </ListHeaderCell>
            </ListHeader>
          </thead>
          <Numeric as="tbody" size="11px" tight>
            {rows.map((row, index) => (
              <RunHistoryRow key={row.id} isFirst={index === 0} row={row} />
            ))}
          </Numeric>
        </table>
      </div>
    </Panel>
  )
}

export { RunHistoryTable }
