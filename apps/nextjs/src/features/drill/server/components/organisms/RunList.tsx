import { ListHeader, Panel } from '@/components/atoms'
import type { RunHistoryEntry } from '@/features/drill/server/api'
import { RunListRow } from '@/features/drill/server/components/molecules/RunListRow'

interface RunListProps {
  certSlug: string
  runs: RunHistoryEntry[]
}

function RunList({ certSlug, runs }: Readonly<RunListProps>) {
  return (
    <Panel as="section" className="overflow-hidden" data-slot="run-list">
      <div className="w-full overflow-x-auto">
        <div className="min-w-[680px]">
          <ListHeader className="flex h-[38px] items-center pr-3 pl-6">
            <span className="w-[190px]">Started</span>
            <span className="flex-1">Scope</span>
            <span className="w-[100px]">Score</span>
            <span className="w-16 text-right">%</span>
            <span className="w-[130px] pl-6">Status</span>
            <span className="w-11" />
          </ListHeader>

          {runs.map((run, index) => (
            <RunListRow
              key={run.id}
              certSlug={certSlug}
              isFirst={index === 0}
              run={run}
            />
          ))}
        </div>
      </div>
    </Panel>
  )
}

export { RunList }
