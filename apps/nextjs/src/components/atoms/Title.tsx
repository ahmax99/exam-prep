import { cn } from '@/utils/mergeClass'

const TITLE_SIZES = {
  md: 'text-[17px]',
  lg: 'text-lg',
  xl: 'text-xl',
  '2xl': 'text-2xl'
} as const

interface TitleProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'h2' | 'p' | 'span'
  size: keyof typeof TITLE_SIZES
}

// Semibold, tight heading text; `as` picks the element, not the look.
function Title({
  as: Element = 'h2',
  size,
  className,
  ...props
}: Readonly<TitleProps>) {
  return (
    <Element
      className={cn(
        'font-semibold tracking-tight',
        TITLE_SIZES[size],
        className
      )}
      data-slot="title"
      {...props}
    />
  )
}

export { Title }
