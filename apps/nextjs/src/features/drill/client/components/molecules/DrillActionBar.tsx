'use client'

import { Button, ShortcutHint } from '@/components/atoms'
import { StickyActionBar } from '@/features/drill/client/components/atoms/StickyActionBar'

interface DrillActionBarProps {
  mode: 'answer' | 'next'
  isBlocked: boolean
  canSubmit: boolean
  isSubmitting: boolean

  onPrevious?: () => void
  onNext: () => void
  onSkip: () => void
  onSubmit: () => void
}

function DrillActionBar({
  mode,
  isBlocked,
  canSubmit,
  isSubmitting,
  onPrevious,
  onNext,
  onSkip,
  onSubmit
}: Readonly<DrillActionBarProps>) {
  return (
    <StickyActionBar>
      {onPrevious && (
        <Button variant="ghost" onClick={onPrevious}>
          Previous
          <ShortcutHint keyLabel="⌫" />
        </Button>
      )}
      {mode === 'next' ? (
        <Button
          className="ml-auto"
          disabled={isBlocked}
          variant={isBlocked ? 'outline' : 'brand'}
          onClick={onNext}
        >
          Next question
          <ShortcutHint keyLabel="↵" />
        </Button>
      ) : (
        <>
          <Button disabled={isBlocked} variant="ghost" onClick={onSkip}>
            Skip
            <ShortcutHint keyLabel="S" />
          </Button>
          <Button
            className="ml-auto"
            disabled={!canSubmit || isSubmitting}
            variant={canSubmit ? 'brand' : 'outline'}
            onClick={onSubmit}
          >
            Submit
            <ShortcutHint keyLabel="↵" muted={!canSubmit} />
          </Button>
        </>
      )}
    </StickyActionBar>
  )
}

export { DrillActionBar }
