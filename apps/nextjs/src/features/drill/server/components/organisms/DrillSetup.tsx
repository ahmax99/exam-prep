import { MicroLabel } from '@/components/atoms'
import { DrillSetupForm } from '@/features/drill/client/components/molecules/DrillSetupForm'
import type { StartRunInput } from '@/features/drill/schemas/startRun.schema'
import { Headline } from '@/features/drill/server/components/atoms/Headline'
import { ResumeRunNotice } from '@/features/drill/server/components/molecules/ResumeRunNotice'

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
      <Headline className="mt-2 max-w-[30ch]" size="display">
        <span data-numeric>{available}</span>{' '}
        {available === 1 ? 'question' : 'questions'} {description}
      </Headline>

      {resumable && (
        <ResumeRunNotice
          answered={resumable.answered}
          href={`/${certSlug}/drill/${resumable.id}`}
          startedAt={resumable.startedAt}
          total={resumable.total}
        />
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
