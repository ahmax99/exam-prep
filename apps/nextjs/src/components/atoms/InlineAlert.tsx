import { cn } from '@/utils/mergeClass'

interface InlineAlertProps {
  className?: string
  children: React.ReactNode
}

// A failure message in the flow of the page, announced as it appears.
function InlineAlert({ className, children }: Readonly<InlineAlertProps>) {
  return (
    <div
      className={cn(
        'border-destructive bg-destructive/10 text-destructive rounded-md border text-sm',
        className
      )}
      data-slot="inline-alert"
      role="alert"
    >
      {children}
    </div>
  )
}

export { InlineAlert }
