import { PromptMarkdown } from '@/features/drill/client/components/atoms/PromptMarkdown'
import { cn } from '@/utils/mergeClass'

interface RevealedOptionProps {
  letter: string
  text: string
  isCorrect: boolean
}

// An answer option shown read-only, with the correct ones marked.
function RevealedOption({
  letter,
  text,
  isCorrect
}: Readonly<RevealedOptionProps>) {
  return (
    <li
      className={cn(
        'flex items-start gap-3 rounded-md border px-3.5 py-2.5 text-sm leading-[1.55]',
        isCorrect
          ? 'border-success bg-success/10'
          : 'border-border text-muted-foreground'
      )}
      data-slot="revealed-option"
    >
      <span
        className={cn(
          'flex size-[22px] shrink-0 items-center justify-center rounded-[3px] border font-mono text-[10px]',
          isCorrect
            ? 'border-success bg-success text-success-foreground'
            : 'border-border'
        )}
      >
        {letter}
      </span>
      <span className="min-w-0 flex-1 break-words">
        <PromptMarkdown text={text} />
      </span>
      {isCorrect && (
        <span className="text-success ml-auto shrink-0 text-xs font-medium">
          Correct
        </span>
      )}
    </li>
  )
}

export { RevealedOption }
