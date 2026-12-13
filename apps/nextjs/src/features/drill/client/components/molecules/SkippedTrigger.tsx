'use client'

import { ListX } from 'lucide-react'

import { Button, Numeric, ShortcutHint } from '@/components/atoms'

interface SkippedTriggerProps {
  count: number
  disabled: boolean
  onClick: () => void
}

// Opens the list of skipped questions; shows how many there are.
function SkippedTrigger({
  count,
  disabled,
  onClick
}: Readonly<SkippedTriggerProps>) {
  return (
    <Button
      aria-label={`Skipped questions (${count})`}
      className="gap-2 px-3.5"
      data-slot="skipped-trigger"
      disabled={disabled}
      size="icon"
      variant="ghost"
      onClick={onClick}
    >
      <ListX className="size-3.5" />
      <Numeric aria-hidden="true" size="10px">
        Skipped {count}
      </Numeric>
      <ShortcutHint keyLabel="L" />
    </Button>
  )
}

export { SkippedTrigger }
