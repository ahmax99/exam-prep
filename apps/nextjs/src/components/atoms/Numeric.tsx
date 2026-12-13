import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/utils/mergeClass'

const numericVariants = cva('font-mono', {
  variants: {
    size: {
      inherit: '',
      '10px': 'text-[10px]',
      '11px': 'text-[11px]',
      '13px': 'text-[13px]'
    },
    tone: {
      inherit: '',
      muted: 'text-muted-foreground'
    },
    // Tight tracking for figures read down a column.
    tight: {
      true: 'tracking-[-0.04em]',
      false: ''
    }
  },
  defaultVariants: { size: 'inherit', tone: 'inherit', tight: false }
})

interface NumericProps
  extends
    React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof numericVariants> {
  as?: 'span' | 'p' | 'div' | 'tbody'
}

// Mono text with tabular digits: dates, scores, counts, codes.
function Numeric({
  as: Element = 'span',
  size,
  tone,
  tight,
  className,
  ...props
}: Readonly<NumericProps>) {
  return (
    <Element
      className={cn(numericVariants({ size, tone, tight }), className)}
      data-numeric
      data-slot="numeric"
      {...props}
    />
  )
}

export { Numeric }
