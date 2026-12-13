import { cn } from '@/utils/mergeClass'

interface CalloutProps {
  className?: string
  children: React.ReactNode
}

// A muted box with a warning rule down its left edge: a prompt to act.
function Callout({ className, children }: Readonly<CalloutProps>) {
  return (
    <div
      className={cn(
        'border-input border-l-warning bg-muted rounded-md border border-l-2',
        className
      )}
      data-slot="callout"
    >
      {children}
    </div>
  )
}

export { Callout }
