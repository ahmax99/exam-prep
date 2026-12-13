import { cn } from '@/utils/mergeClass'

interface MicroLabelProps {
  children: React.ReactNode
  // brand: on a brand-coloured surface.
  tone?: 'muted' | 'brand'
  className?: string
}

const MicroLabel = ({
  children,
  tone = 'muted',
  className
}: Readonly<MicroLabelProps>) => (
  <p
    className={cn(
      'font-mono text-[9px] font-medium tracking-widest uppercase',
      tone === 'muted' ? 'text-muted-foreground' : 'text-brand-foreground',
      className
    )}
    data-slot="micro-label"
  >
    {children}
  </p>
)

export { MicroLabel }
