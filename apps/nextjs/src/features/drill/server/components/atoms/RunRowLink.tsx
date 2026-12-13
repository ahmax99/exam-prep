import Link from 'next/link'

import { cn } from '@/utils/mergeClass'

type RunRowLinkProps = React.ComponentProps<typeof Link> & {
  // An unfinished run's row is tinted, so its hover stays on that tint.
  isOpen: boolean
}

// The clickable part of a past-runs row: everything but the delete button.
function RunRowLink({
  isOpen,
  className,
  ...props
}: Readonly<RunRowLinkProps>) {
  return (
    <Link
      className={cn(
        'hover:bg-muted transition-colors',
        isOpen && 'hover:bg-row-active',
        className
      )}
      data-slot="run-row-link"
      {...props}
    />
  )
}

export { RunRowLink }
