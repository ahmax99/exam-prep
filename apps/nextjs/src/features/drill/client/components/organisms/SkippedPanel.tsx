'use client'

import { Text } from '@/components/atoms'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle
} from '@/components/molecules/Sheet'
import { SkippedEntryButton } from '@/features/drill/client/components/atoms/SkippedEntryButton'
import { SkippedTrigger } from '@/features/drill/client/components/molecules/SkippedTrigger'

interface SkippedEntry {
  index: number
  id: string
  objective: string
  prompt: string
}

interface SkippedPanelProps {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  entries: SkippedEntry[]
  questionCount: number
  currentIndex: number
  isDisabled: boolean
  onJump: (index: number) => void
}

function SkippedPanel({
  isOpen,
  onOpenChange,
  entries,
  questionCount,
  currentIndex,
  isDisabled,
  onJump
}: Readonly<SkippedPanelProps>) {
  return (
    <>
      {entries.length > 0 && (
        <SkippedTrigger
          count={entries.length}
          disabled={isDisabled}
          onClick={() => onOpenChange(true)}
        />
      )}

      <Sheet open={isOpen} onOpenChange={onOpenChange}>
        <SheetContent data-slot="skipped-panel" side="right">
          <SheetHeader>
            <SheetTitle>Skipped questions</SheetTitle>
            <SheetDescription>
              Pick one to go back and answer it. Everything else in the run
              stays where it is.
            </SheetDescription>
          </SheetHeader>

          <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-4">
            {entries.length === 0 ? (
              <Text tone="muted">Nothing skipped so far in this run.</Text>
            ) : (
              <ol className="flex flex-col gap-1">
                {entries.map((entry) => (
                  <li key={entry.id}>
                    <SkippedEntryButton
                      isCurrent={entry.index === currentIndex}
                      objective={entry.objective}
                      position={entry.index + 1}
                      prompt={entry.prompt}
                      questionCount={questionCount}
                      onClick={() => onJump(entry.index)}
                    />
                  </li>
                ))}
              </ol>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}

export { SkippedPanel }
export type { SkippedEntry }
