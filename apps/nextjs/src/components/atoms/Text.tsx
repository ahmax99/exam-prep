import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/utils/mergeClass'

const textVariants = cva('', {
  variants: {
    size: {
      inherit: '',
      sm: 'text-sm',
      '15px': 'text-[15px]'
    },
    tone: {
      inherit: '',
      muted: 'text-muted-foreground',
      prose: 'text-prose-foreground'
    },
    weight: {
      inherit: '',
      medium: 'font-medium'
    }
  },
  defaultVariants: { size: 'inherit', tone: 'inherit', weight: 'inherit' }
})

interface TextProps
  extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof textVariants> {
  as?: 'p' | 'span' | 'div' | 'legend'
}

// Body copy in the sans face. Sizes are the few the app actually uses.
function Text({
  as: Element = 'p',
  size,
  tone,
  weight,
  className,
  ...props
}: Readonly<TextProps>) {
  return (
    <Element
      className={cn(textVariants({ size, tone, weight }), className)}
      data-slot="text"
      {...props}
    />
  )
}

export { Text }
