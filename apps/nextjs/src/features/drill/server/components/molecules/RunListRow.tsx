import { ListRow, Numeric, Text } from '@/components/atoms'
import { DeleteRunButton } from '@/features/drill/client/components/molecules/DeleteRunButton'
import {
  runCompletion,
  runDateFormatter
} from '@/features/drill/lib/runHistory'
import { describeScope } from '@/features/drill/lib/scopeDescription'
import type { RunHistoryEntry } from '@/features/drill/server/api'
import { RunRowLink } from '@/features/drill/server/components/atoms/RunRowLink'
import { RunStatus } from '@/features/drill/server/components/atoms/RunStatus'
import { toPercent } from '@/utils/toPercent'

interface RunListRowProps {
  certSlug: string
  run: RunHistoryEntry
  isFirst: boolean
}

// A past run: opens its summary, or resumes it while it is still open.
function RunListRow({ certSlug, run, isFirst }: Readonly<RunListRowProps>) {
  const formatted = runDateFormatter.format(run.startedAt)
  const completion = runCompletion(run)
  const isOpen = completion.kind === 'in-progress'

  return (
    <ListRow
      active={isOpen}
      className="flex items-center pr-3"
      data-slot="run-list-row"
      separator={isFirst ? 'none' : 'top'}
    >
      <RunRowLink
        aria-label={
          isOpen
            ? `Resume run started ${formatted}`
            : `Summary for run started ${formatted}`
        }
        className="flex min-h-[50px] flex-1 items-center pl-6"
        href={
          isOpen
            ? `/${certSlug}/drill/${run.id}`
            : `/${certSlug}/drill/${run.id}/summary`
        }
        isOpen={isOpen}
      >
        <Numeric className="w-[190px]" size="11px" tight>
          {formatted}
        </Numeric>
        <Text as="span" className="flex-1" size="15px">
          {describeScope(run.scopeKind, run.scopeValue, certSlug)}
        </Text>
        <Numeric className="w-[100px]" size="11px" tight>
          {run.score} / {run.total}
        </Numeric>
        <Numeric className="w-16 text-right" size="11px" tight>
          {isOpen ? '—' : `${toPercent(run.score, run.total)}%`}
        </Numeric>
        <RunStatus className="w-[130px] pl-6" completion={completion} />
      </RunRowLink>
      <DeleteRunButton runId={run.id} runLabel={formatted} />
    </ListRow>
  )
}

export { RunListRow }
