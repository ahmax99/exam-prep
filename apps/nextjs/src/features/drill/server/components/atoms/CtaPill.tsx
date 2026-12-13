import { ArrowRight } from 'lucide-react'

interface CtaPillProps {
  children: React.ReactNode
}

// Looks like a button inside a card that is itself the link, so it isn't one.
function CtaPill({ children }: Readonly<CtaPillProps>) {
  return (
    <span
      className="bg-brand-foreground text-accent-foreground inline-flex min-h-11 shrink-0 items-center gap-2 rounded-[4px] px-5 text-[15px] font-semibold"
      data-slot="cta-pill"
    >
      {children}
      <ArrowRight aria-hidden="true" className="size-4" />
    </span>
  )
}

export { CtaPill }
