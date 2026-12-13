import { cn } from '@/utils/mergeClass'

import { PromptMarkdown } from './PromptMarkdown'

interface ExplanationPanelProps {
  explanation: string
  className?: string
  // Lists of answered questions turn this off so the page isn't full of
  // identically named regions.
  isRegion?: boolean
}

function ExplanationPanel({
  explanation,
  className,
  isRegion = true
}: Readonly<ExplanationPanelProps>) {
  const Element = isRegion ? 'section' : 'div'
  return (
    <Element
      aria-label={isRegion ? 'Explanation' : undefined}
      className={cn(
        'bg-muted text-prose-foreground [&_code]:bg-secondary mt-6 max-w-[70ch] rounded-md px-5 py-[18px] text-sm leading-[1.65]',
        className
      )}
      data-slot="explanation-panel"
    >
      <PromptMarkdown text={explanation} />
    </Element>
  )
}

export { ExplanationPanel }
