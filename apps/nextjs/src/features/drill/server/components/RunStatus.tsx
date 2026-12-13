import { CircleCheck, CircleDashed, CirclePlay } from 'lucide-react'

import type { RunCompletion } from '@/features/drill/lib/runHistory'
import { cn } from '@/utils/mergeClass'

interface RunStatusProps {
  completion: RunCompletion
  className?: string
}

const STATUS_STYLES: Record<RunCompletion['kind'], string> = {
  complete: 'text-foreground font-medium',
  incomplete: 'text-muted-foreground',
  'in-progress': 'text-brand font-medium'
}

const STATUS_ICONS = {
  complete: CircleCheck,
  incomplete: CircleDashed,
  'in-progress': CirclePlay
} satisfies Record<RunCompletion['kind'], unknown>

const statusLabel = (completion: RunCompletion) => {
  switch (completion.kind) {
    case 'complete':
      return 'Complete'
    case 'in-progress':
      return 'In progress'
    case 'incomplete':
      return `${completion.skipped} skipped`
  }
}

// Status is carried by icon shape and weight, not colour: the verdict hues
// are reserved for answer outcomes (DESIGN.md, The Verdict Reservation).
function RunStatus({ completion, className }: Readonly<RunStatusProps>) {
  const Icon = STATUS_ICONS[completion.kind]

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-sans text-[12px] tracking-normal',
        STATUS_STYLES[completion.kind],
        className
      )}
      data-slot="run-status"
      data-status={completion.kind}
    >
      <Icon aria-hidden="true" className="size-3.5 shrink-0" />
      {statusLabel(completion)}
    </span>
  )
}

export { RunStatus }
