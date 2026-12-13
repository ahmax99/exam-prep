import Link from 'next/link'

import { cn } from '@/utils/mergeClass'

interface ExamLinkProps {
  href: string
  code: string
  title: string
  questionCount: number
  selected: boolean
}

// Selects an exam on the certification page: code, title and bank size.
function ExamLink({
  href,
  code,
  title,
  questionCount,
  selected
}: Readonly<ExamLinkProps>) {
  return (
    <Link
      aria-current={selected ? 'true' : undefined}
      className="focus-visible:ring-ring/50 flex min-h-11 flex-1 items-center gap-[18px] rounded-[4px] focus-visible:ring-[3px] focus-visible:outline-none"
      data-slot="exam-link"
      href={href}
    >
      <span
        className={cn(
          'font-mono text-[11px] tracking-[-0.04em]',
          selected ? 'text-accent-foreground' : 'text-muted-foreground'
        )}
        data-numeric
      >
        {code}
      </span>
      <span
        className={cn(
          'flex-1 truncate text-[15px]',
          selected ? 'font-medium' : 'text-muted-foreground'
        )}
      >
        {title}
      </span>
      <span
        className="text-muted-foreground font-mono text-[10px] tracking-[-0.04em]"
        data-numeric
      >
        {questionCount}
      </span>
    </Link>
  )
}

export { ExamLink }
