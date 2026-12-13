import type { Ref } from 'react'

import { cn } from '@/utils/mergeClass'

interface PanelProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'div' | 'section' | 'article'
  radius?: 'md' | 'lg'
  // For a panel that receives focus from code, so it shows no outline.
  focusable?: boolean
  ref?: Ref<HTMLElement>
}

// The bordered card surface that page sections sit on.
function Panel({
  as = 'div',
  radius = 'lg',
  focusable = false,
  className,
  ref,
  ...props
}: Readonly<PanelProps>) {
  // Widened so one HTMLElement ref fits every tag; div alone is narrower.
  const Element = as as React.ElementType
  return (
    <Element
      ref={ref}
      className={cn(
        'border-border bg-card border',
        radius === 'lg' ? 'rounded-lg' : 'rounded-md',
        focusable && 'outline-none',
        className
      )}
      data-slot="panel"
      tabIndex={focusable ? -1 : undefined}
      {...props}
    />
  )
}

export { Panel }
