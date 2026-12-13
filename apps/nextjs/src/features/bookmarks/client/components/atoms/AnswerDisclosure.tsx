import { ChevronDown } from 'lucide-react'

import { cn } from '@/utils/mergeClass'

interface AnswerDisclosureProps {
  className?: string
  children: React.ReactNode
}

// Native <details> keeps the answer hidden until asked for, with no client
// state. The summary swaps between "Show answer" and "Hide answer".
function AnswerDisclosure({
  className,
  children
}: Readonly<AnswerDisclosureProps>) {
  return (
    <details
      className={cn('group/answer', className)}
      data-slot="answer-disclosure"
    >
      <summary className="text-muted-foreground hover:text-foreground inline-flex min-h-11 cursor-pointer list-none items-center gap-2 text-sm font-medium transition-colors [&::-webkit-details-marker]:hidden">
        <ChevronDown
          aria-hidden="true"
          className="size-3.5 -rotate-90 transition-transform group-open/answer:rotate-0"
        />
        <span className="group-open/answer:hidden">Show answer</span>
        <span className="hidden group-open/answer:inline">Hide answer</span>
      </summary>
      {children}
    </details>
  )
}

export { AnswerDisclosure }
