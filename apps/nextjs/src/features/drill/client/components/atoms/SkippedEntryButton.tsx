'use client'

import { stripInlineMarkdown } from '@/features/drill/lib/inlineMarkdown'

interface SkippedEntryButtonProps {
  position: number
  questionCount: number
  objective: string
  prompt: string
  isCurrent: boolean
  onClick: () => void
}

// A skipped question in the drill's side sheet; picking it jumps back to it.
function SkippedEntryButton({
  position,
  questionCount,
  objective,
  prompt,
  isCurrent,
  onClick
}: Readonly<SkippedEntryButtonProps>) {
  return (
    <button
      aria-current={isCurrent ? 'true' : undefined}
      className="hover:bg-accent aria-[current]:border-brand border-border/0 flex w-full flex-col gap-1 rounded-lg border p-3 text-left"
      data-slot="skipped-entry"
      type="button"
      onClick={onClick}
    >
      <span className="text-muted-foreground font-mono text-xs" data-numeric>
        {position} / {questionCount} · {objective}
      </span>
      <span className="line-clamp-2 leading-snug">
        {stripInlineMarkdown(prompt)}
      </span>
    </button>
  )
}

export { SkippedEntryButton }
