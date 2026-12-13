import { Figure, MicroLabel, Numeric, Panel } from '@/components/atoms'
import type { RunOutcomes } from '@/features/drill/lib/runOutcomes'
import { Headline } from '@/features/drill/server/components/atoms/Headline'
import { OutcomeBar } from '@/features/drill/server/components/atoms/OutcomeBar'
import { OutcomeStats } from '@/features/drill/server/components/molecules/OutcomeStats'

interface RunSummaryProps {
  headline: string
  outcomes: RunOutcomes
  children?: React.ReactNode
}

function RunSummary({
  headline,
  outcomes,
  children
}: Readonly<RunSummaryProps>) {
  return (
    <Panel as="section" className="px-9 py-[34px]" data-slot="run-summary">
      <div className="flex flex-wrap items-start justify-between gap-x-12 gap-y-4 sm:flex-nowrap">
        <div className="min-w-0">
          <MicroLabel>Run complete</MicroLabel>
          <Headline className="mt-3 max-w-[42ch]">{headline}</Headline>
        </div>
        <Figure
          className="shrink-0"
          size={64}
          suffix="%"
          value={outcomes.percent}
        />
      </div>

      <Numeric as="p" className="mt-[26px]" size="11px" tone="muted">
        {outcomes.score} / {outcomes.total} scored
      </Numeric>

      <OutcomeBar className="mt-2.5" outcomes={outcomes} />

      <OutcomeStats className="mt-[26px]" outcomes={outcomes} />

      {children}
    </Panel>
  )
}

export { RunSummary }
