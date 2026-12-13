'use client'

import { Button, InlineAlert } from '@/components/atoms'
import type { FailedSubmit } from '@/features/drill/client/hooks/useDrillSubmissions'

const SUBMIT_ERROR_MESSAGES: Record<FailedSubmit['kind'], string> = {
  answer: "We couldn't save your answer. Nothing was recorded — try again.",
  'self-grade': "We couldn't record how you graded yourself. Try again."
}

interface DrillSubmitErrorProps {
  kind: FailedSubmit['kind']
  isRetrying: boolean
  onRetry: () => void
}

function DrillSubmitError({
  kind,
  isRetrying,
  onRetry
}: Readonly<DrillSubmitErrorProps>) {
  return (
    <InlineAlert className="mt-4 flex flex-wrap items-center gap-3 px-4 py-3">
      <p className="min-w-0 flex-1">{SUBMIT_ERROR_MESSAGES[kind]}</p>
      <Button
        className="h-9 shrink-0"
        disabled={isRetrying}
        size="sm"
        variant="destructive"
        onClick={onRetry}
      >
        Retry
      </Button>
    </InlineAlert>
  )
}

export { DrillSubmitError }
