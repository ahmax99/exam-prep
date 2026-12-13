import Link from 'next/link'

import { ArrowRight } from 'lucide-react'

import { Button, MicroLabel } from '@/components/atoms'
import { DrillSetupForm } from '@/features/drill/client/components/molecules/DrillSetupForm'
import { runDateFormatter } from '@/features/drill/lib/runHistory'
import type { StartRunInput } from '@/features/drill/schemas/startRun.schema'

interface ResumableRun {
  id: string
  startedAt: Date
  answered: number
  total: number
}

interface DrillSetupProps {
  certSlug: string
  scope: Pick<StartRunInput, 'scopeKind' | 'scopeValue' | 'certSlug'>
  description: string
  available: number
  initialSize: number
  resumable: ResumableRun | null
}

function DrillSetup({
  certSlug,
  scope,
  description,
  available,
  initialSize,
  resumable
}: Readonly<DrillSetupProps>) {
  return (
    <div data-slot="drill-setup">
      <MicroLabel>New drill</MicroLabel>
      <h1 className="mt-2 max-w-[30ch] text-[27px] leading-[1.15] font-semibold tracking-[-0.025em] text-balance lg:text-[34px]">
        <span data-numeric>{available}</span>{' '}
        {available === 1 ? 'question' : 'questions'} {description}
      </h1>

      {resumable && (
        <section
          className="border-border bg-card mt-8 flex flex-wrap items-center justify-between gap-4 rounded-lg border px-6 py-5"
          data-slot="drill-setup-resume"
        >
          <div>
            <p className="font-medium">
              You have an unfinished run from{' '}
              {runDateFormatter.format(resumable.startedAt)}
            </p>
            <p className="text-muted-foreground mt-1 text-sm">
              <span data-numeric>
                {resumable.answered} of {resumable.total}
              </span>{' '}
              answered. It keeps the questions picked that day.
            </p>
          </div>
          <Button
            nativeButton={false}
            render={<Link href={`/${certSlug}/drill/${resumable.id}`} />}
            variant="outline"
          >
            Resume, {resumable.total - resumable.answered} left
            <ArrowRight />
          </Button>
        </section>
      )}

      <DrillSetupForm
        available={available}
        initialSize={initialSize}
        scope={scope}
      />
    </div>
  )
}

export { DrillSetup }
