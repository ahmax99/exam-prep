import { cn } from '@/utils/mergeClass'

import { PromptMarkdown } from './PromptMarkdown'

interface PromptTextProps {
  text: string
  className?: string
}

// A question prompt quoted in a list, below the drill screen's own size.
function PromptText({ text, className }: Readonly<PromptTextProps>) {
  return (
    <p
      className={cn('text-base leading-[1.55]', className)}
      data-slot="prompt-text"
    >
      <PromptMarkdown text={text} />
    </p>
  )
}

export { PromptText }
