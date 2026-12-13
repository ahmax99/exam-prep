import { cn } from '@/utils/mergeClass'

interface KbdProps {
  children: React.ReactNode
  className?: string
}

// A key name inside running text.
function Kbd({ children, className }: Readonly<KbdProps>) {
  return (
    <kbd className={cn('font-mono', className)} data-slot="kbd">
      {children}
    </kbd>
  )
}

export { Kbd }
