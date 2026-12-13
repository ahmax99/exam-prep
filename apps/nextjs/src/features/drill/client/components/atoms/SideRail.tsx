import { cn } from '@/utils/mergeClass'

interface SideRailProps {
  className?: string
  children: React.ReactNode
}

// A column beside the main content, set off by a rule on its left.
function SideRail({ className, children }: Readonly<SideRailProps>) {
  return (
    <aside
      className={cn('border-border border-l', className)}
      data-slot="side-rail"
    >
      {children}
    </aside>
  )
}

export { SideRail }
