import { cn } from '@/utils/mergeClass'

const Term = ({ children }: Readonly<{ children: React.ReactNode }>) => (
  <span className="text-foreground font-medium">{children}</span>
)

interface MasteryGlossaryProps {
  className?: string
}

// What the three mastery words mean, in one paragraph.
function MasteryGlossary({ className }: Readonly<MasteryGlossaryProps>) {
  return (
    <p
      className={cn('text-muted-foreground text-sm', className)}
      data-slot="mastery-glossary"
    >
      <Term>Mastered</Term> — two correct answers in a row. <Term>Missed</Term>{' '}
      — your last attempt on this question was wrong. <Term>Unseen</Term> — not
      attempted yet.
    </p>
  )
}

export { MasteryGlossary }
