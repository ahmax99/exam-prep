import { cn } from '@/utils/mergeClass'

const SWATCH_TONES = {
  success: 'bg-success',
  warning: 'bg-warning',
  destructive: 'bg-destructive',
  neutral: 'bg-neutral'
} as const

type SwatchTone = keyof typeof SWATCH_TONES

interface SwatchProps {
  tone: SwatchTone
  size?: 'sm' | 'md'
}

// A small dot keyed to an outcome colour, used in legends and stat labels.
function Swatch({ tone, size = 'md' }: Readonly<SwatchProps>) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'shrink-0 rounded-full',
        size === 'md' ? 'size-2' : 'size-1.5',
        SWATCH_TONES[tone]
      )}
      data-slot="swatch"
    />
  )
}

export { Swatch }
export type { SwatchTone }
