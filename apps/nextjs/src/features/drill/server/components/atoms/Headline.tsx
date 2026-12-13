import { cn } from '@/utils/mergeClass'

const HEADLINE_SIZES = {
  // Grows on large screens, where the launcher has the width to spare.
  display: 'leading-[1.15] lg:text-[34px]',
  default: 'leading-[1.22]'
} as const

interface HeadlineProps {
  size?: keyof typeof HEADLINE_SIZES
  className?: string
  children: React.ReactNode
}

// A page's own h1 when a drill feature section owns the top of the page.
function Headline({
  size = 'default',
  className,
  children
}: Readonly<HeadlineProps>) {
  return (
    <h1
      className={cn(
        'text-[27px] font-semibold tracking-[-0.025em] text-balance',
        HEADLINE_SIZES[size],
        className
      )}
      data-slot="headline"
    >
      {children}
    </h1>
  )
}

export { Headline }
