import Link from 'next/link'

import { cn } from '@/utils/mergeClass'

const HERO_TONES = {
  brand:
    'bg-brand text-brand-foreground focus-visible:ring-ring/50 group/drill transition-opacity hover:opacity-95 focus-visible:ring-[3px] focus-visible:ring-offset-2 focus-visible:outline-none',
  card: 'border-border bg-card',
  skeleton: 'bg-skeleton'
} as const

interface HeroCardProps {
  tone: keyof typeof HERO_TONES
  // Makes the whole card one link.
  href?: string
  as?: 'div' | 'section'
  className?: string
  'aria-label'?: string
  children: React.ReactNode
}

// The tall top-of-page card: the recommended drill and overall mastery.
function HeroCard({
  tone,
  href,
  as: Element = 'div',
  className,
  children,
  ...props
}: Readonly<HeroCardProps>) {
  const classes = cn(
    'flex min-h-[208px] flex-col justify-between gap-8 rounded-md px-8 py-[30px]',
    HERO_TONES[tone],
    className
  )

  if (href) {
    return (
      <Link className={classes} data-slot="hero-card" href={href} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <Element className={classes} data-slot="hero-card" {...props}>
      {children}
    </Element>
  )
}

export { HeroCard }
