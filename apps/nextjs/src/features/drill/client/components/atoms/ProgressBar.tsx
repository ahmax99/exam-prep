import { cn } from '@/utils/mergeClass'

interface ProgressBarProps {
  percent: number
  className?: string
}

// How far through the run the user is. Decorative: the count says it in text.
function ProgressBar({ percent, className }: Readonly<ProgressBarProps>) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'bg-row-border dark:bg-secondary h-1.5 overflow-hidden rounded-full',
        className
      )}
      data-slot="progress-bar"
    >
      <span
        className="bg-brand block h-full rounded-full transition-[width] duration-[320ms] ease-[var(--ease-om)]"
        style={{ width: `${percent}%` }}
      />
    </span>
  )
}

export { ProgressBar }
