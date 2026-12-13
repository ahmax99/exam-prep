import Link from 'next/link'

import { PromptMarkdown } from '@/features/drill/client/components/atoms/PromptMarkdown'

interface SkippedQuestionLinkProps {
  href: string
  position: number
  total: number
  objective: string
  prompt: string
}

// A skipped question on the run summary; following it answers that one.
function SkippedQuestionLink({
  href,
  position,
  total,
  objective,
  prompt
}: Readonly<SkippedQuestionLinkProps>) {
  return (
    <Link
      className="hover:bg-muted -mx-3.5 flex min-h-11 flex-col justify-center gap-[5px] rounded-md px-3.5 py-3 transition-colors"
      data-slot="skipped-question-link"
      href={href}
    >
      <span
        className="text-muted-foreground font-mono text-[10px]"
        data-numeric
      >
        {position} / {total} · {objective}
      </span>
      <span className="text-[15px] leading-[1.35]">
        <PromptMarkdown text={prompt} />
      </span>
    </Link>
  )
}

export { SkippedQuestionLink }
