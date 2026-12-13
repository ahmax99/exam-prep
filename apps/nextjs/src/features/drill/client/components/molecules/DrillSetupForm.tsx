'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

import { ArrowRight } from 'lucide-react'

import { Button, Text } from '@/components/atoms'
import { SessionSizeOption } from '@/features/drill/client/components/atoms/SessionSizeOption'
import { startRun } from '@/features/drill/client/lib/startRun'
import { sessionSizeChoices } from '@/features/drill/lib/sessionSize'
import type { StartRunInput } from '@/features/drill/schemas/startRun.schema'
import { usePendingAction } from '@/hooks/usePendingAction'

interface DrillSetupFormProps {
  scope: Pick<StartRunInput, 'scopeKind' | 'scopeValue' | 'certSlug'>
  available: number
  initialSize: number
}

const sizeLabel = (size: number, available: number) =>
  size === available ? `All ${available}` : `${size}`

function DrillSetupForm({
  scope,
  available,
  initialSize
}: Readonly<DrillSetupFormProps>) {
  const router = useRouter()
  const [size, setSize] = useState(initialSize)
  const starting = usePendingAction()

  // The run is created on submit (a POST), never by opening this page.
  const start = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    starting.run(() => startRun({ ...scope, limit: size }), {
      onSuccess: ({ id }) => router.push(`/${scope.certSlug}/drill/${id}`),
      staysPendingOnSuccess: true
    })
  }

  return (
    <form className="mt-8" data-slot="drill-setup-form" onSubmit={start}>
      <fieldset>
        <Text as="legend" size="sm" weight="medium">
          Questions this session
        </Text>
        <div className="mt-3 flex flex-wrap gap-2">
          {sessionSizeChoices(available).map((choice) => (
            <SessionSizeOption
              key={choice}
              checked={size === choice}
              label={sizeLabel(choice, available)}
              value={choice}
              onSelect={() => setSize(choice)}
            />
          ))}
        </div>
        <Text className="mt-3" size="sm" tone="muted">
          Weakest first: missed, then new, then shaky. Order is shuffled every
          run.
        </Text>
      </fieldset>

      <Button
        className="mt-7"
        disabled={starting.isPending}
        type="submit"
        variant="brand"
      >
        Start {size === 1 ? '1 question' : `${size} questions`}
        <ArrowRight />
      </Button>
    </form>
  )
}

export { DrillSetupForm }
