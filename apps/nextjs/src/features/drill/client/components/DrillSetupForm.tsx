'use client'

import { useRouter } from 'next/navigation'
import { useRef, useState } from 'react'

import { ArrowRight } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/atoms'
import { sessionSizeChoices } from '@/features/drill/lib/sessionSize'
import type { StartRunInput } from '@/features/drill/schemas/startRun.schema'

import { startRun } from '../lib/startRun'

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
  const [isStarting, setIsStarting] = useState(false)
  const isStartingRef = useRef(false)

  // The run is created on submit (a POST), never by opening this page.
  const start = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isStartingRef.current) return
    isStartingRef.current = true
    setIsStarting(true)
    startRun({ ...scope, limit: size }).match(
      ({ id }) => router.push(`/${scope.certSlug}/drill/${id}`),
      (error) => {
        toast.error(error.message)
        isStartingRef.current = false
        setIsStarting(false)
      }
    )
  }

  return (
    <form className="mt-8" data-slot="drill-setup-form" onSubmit={start}>
      <fieldset>
        <legend className="text-sm font-medium">Questions this session</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {sessionSizeChoices(available).map((choice) => (
            <label
              key={choice}
              className="border-outline text-muted-foreground hover:text-foreground hover:bg-muted has-checked:border-brand has-checked:bg-accent has-checked:text-accent-foreground has-focus-visible:ring-ring/50 inline-flex min-h-11 min-w-14 cursor-pointer items-center justify-center rounded-[4px] border px-4 font-mono text-[13px] font-medium transition-colors has-focus-visible:ring-[3px]"
            >
              <input
                checked={size === choice}
                className="sr-only"
                name="session-size"
                type="radio"
                value={choice}
                onChange={() => setSize(choice)}
              />
              {sizeLabel(choice, available)}
            </label>
          ))}
        </div>
        <p className="text-muted-foreground mt-3 text-sm">
          Weakest first: missed, then new, then shaky. Order is shuffled every
          run.
        </p>
      </fieldset>

      <Button
        className="mt-7"
        disabled={isStarting}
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
