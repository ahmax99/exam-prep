import { cn } from '@/utils/mergeClass'

import { Swatch, type SwatchTone } from './Swatch'

type StatSize = 'sm' | 'lg'

// sm sits under a rule; lg is a row of cells split by 1px gaps.
const GRID_STYLES: Record<StatSize, string> = {
  sm: 'border-row-border grid grid-cols-2 gap-4 border-t pt-4 sm:grid-cols-4',
  lg: 'bg-row-border grid grid-cols-2 gap-px sm:grid-cols-4'
}

const STAT_STYLES: Record<
  StatSize,
  { cell: string; label: string; value: string }
> = {
  sm: {
    cell: '',
    label: 'gap-[7px] text-xs',
    value: 'mt-[5px] text-sm tracking-[-0.04em]'
  },
  lg: {
    cell: 'bg-card px-[18px] py-2 first:pl-0 sm:py-0',
    label: 'gap-2 text-[13px]',
    value: 'mt-2 text-[22px] tracking-[-0.07em]'
  }
}

interface StatGridProps {
  size: StatSize
  className?: string
  children: React.ReactNode
}

function StatGrid({ size, className, children }: Readonly<StatGridProps>) {
  return (
    <dl className={cn(GRID_STYLES[size], className)} data-slot="stat-grid">
      {children}
    </dl>
  )
}

interface StatProps {
  size: StatSize
  label: string
  value: number
  swatch?: SwatchTone
}

// One labelled count inside a StatGrid of the same size.
function Stat({ size, label, value, swatch }: Readonly<StatProps>) {
  const style = STAT_STYLES[size]

  return (
    <div className={style.cell || undefined} data-slot="stat">
      <dt
        className={cn('text-muted-foreground flex items-center', style.label)}
      >
        {swatch && <Swatch size={size === 'lg' ? 'md' : 'sm'} tone={swatch} />}
        {label}
      </dt>
      <dd className={cn('font-mono', style.value)} data-numeric>
        {value}
      </dd>
    </div>
  )
}

export { Stat, StatGrid }
