import { cn } from '@/utils/mergeClass'

interface AnswerLineProps {
  label: string
  // Lines stacked together share one label width so their answers align.
  alignLabel?: boolean
  children: React.ReactNode
}

// A label and the answer it names, such as "Your answer" and its chip.
function AnswerLine({
  label,
  alignLabel = false,
  children
}: Readonly<AnswerLineProps>) {
  return (
    <p className="flex items-baseline gap-2.5 text-sm" data-slot="answer-line">
      <span
        className={cn(
          'text-muted-foreground shrink-0',
          alignLabel && 'w-[104px]'
        )}
      >
        {label}
      </span>
      {children}
    </p>
  )
}

export { AnswerLine }
