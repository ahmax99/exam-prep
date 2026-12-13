import { cn } from '@/utils/mergeClass'

interface FigureStyle {
  value: string
  suffix: string
  gap: string
}

const FIGURE_STYLES: Record<26 | 34 | 40 | 60 | 64, FigureStyle> = {
  26: {
    value: 'text-[26px] leading-none tracking-[-0.07em]',
    suffix: '',
    gap: ''
  },
  34: {
    value: 'text-[34px] leading-none tracking-[-0.08em]',
    suffix: 'text-muted-foreground font-mono text-[15px] tracking-[-0.05em]',
    gap: 'gap-1.5'
  },
  40: {
    value: 'text-[40px] leading-none tracking-[-0.07em]',
    suffix: 'text-muted-foreground font-mono text-[15px] tracking-[-0.05em]',
    gap: 'gap-2'
  },
  60: {
    value: 'text-[60px] leading-[0.9] tracking-[-0.08em]',
    suffix: 'text-sm',
    gap: 'gap-3'
  },
  64: {
    value: 'text-[64px] leading-[0.86] tracking-[-0.08em]',
    suffix: 'text-muted-foreground font-mono text-xl tracking-[-0.06em]',
    gap: 'gap-2.5'
  }
}

interface FigureProps {
  value: React.ReactNode
  size: keyof typeof FIGURE_STYLES
  // Unit or context after the number, such as "/ 40" or "%".
  suffix?: React.ReactNode
  className?: string
}

// The big headline number on a card, with an optional quieter suffix.
function Figure({ value, size, suffix, className }: Readonly<FigureProps>) {
  const style = FIGURE_STYLES[size]
  const numberClassName = cn('font-mono', style.value)

  if (!suffix) {
    return (
      <span
        className={cn(numberClassName, className)}
        data-numeric
        data-slot="figure"
      >
        {value}
      </span>
    )
  }

  return (
    <p
      className={cn('flex items-baseline', style.gap, className)}
      data-slot="figure"
    >
      <span className={numberClassName} data-numeric>
        {value}
      </span>
      <span className={style.suffix}>{suffix}</span>
    </p>
  )
}

export { Figure }
