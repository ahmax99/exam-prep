import { cn } from '@/utils/mergeClass'

interface AnswerChipProps {
  tone: 'yours' | 'correct'
  className?: string
  children: React.ReactNode
}

function AnswerChip({ tone, className, children }: Readonly<AnswerChipProps>) {
  return (
    <span
      className={cn(
        'min-w-0 rounded-[3px] px-1.5 py-0.5 font-mono text-xs tracking-[-0.04em] break-words',
        tone === 'yours'
          ? 'bg-destructive-tint text-destructive-ink'
          : 'bg-success-tint text-success-ink',
        className
      )}
      data-slot="answer-chip"
    >
      {children}
    </span>
  )
}

export { AnswerChip }
