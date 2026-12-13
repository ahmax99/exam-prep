import Link from 'next/link'

import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/utils/mergeClass'

const chipLinkVariants = cva(
  'focus-visible:ring-ring/50 inline-flex items-center rounded-[4px] border px-4 text-[13px] font-medium transition-colors focus-visible:ring-[3px] focus-visible:outline-none',
  {
    variants: {
      // selected: the filter in force. emphasis: the action on the chosen row.
      tone: {
        idle: 'border-outline text-muted-foreground hover:text-foreground hover:bg-muted',
        selected: 'border-brand text-accent-foreground bg-accent',
        emphasis: 'border-brand text-accent-foreground hover:bg-accent'
      },
      size: {
        sm: 'h-9 shrink-0',
        md: 'min-h-11 gap-2'
      }
    },
    defaultVariants: { tone: 'idle', size: 'md' }
  }
)

type ChipLinkProps = React.ComponentProps<typeof Link> &
  VariantProps<typeof chipLinkVariants>

// A small outlined link: a filter choice or a compact row action.
function ChipLink({
  tone,
  size,
  className,
  ...props
}: Readonly<ChipLinkProps>) {
  return (
    <Link
      className={cn(chipLinkVariants({ tone, size }), className)}
      data-slot="chip-link"
      {...props}
    />
  )
}

export { ChipLink }
