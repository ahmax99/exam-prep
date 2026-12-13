import Link from 'next/link'

import { cn } from '@/utils/mergeClass'

// How a row draws the rule above it. A list with a header row above its
// rows can't use :first-child, so those callers say which rows get one.
const SEPARATORS = {
  none: '',
  top: 'border-row-border border-t',
  'not-first': 'border-row-border not-first:border-t',
  'not-first-of-type': 'border-row-border border-t first-of-type:border-0'
} as const

type Separator = keyof typeof SEPARATORS

interface ListRowProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'div' | 'tr' | 'li' | 'article'
  separator?: Separator
  // The row the user is on: the current run, the selected exam.
  active?: boolean
}

function ListRow({
  as: Element = 'div',
  separator = 'none',
  active = false,
  className,
  ...props
}: Readonly<ListRowProps>) {
  return (
    <Element
      className={cn(
        SEPARATORS[separator],
        active && 'bg-row-active',
        className
      )}
      data-slot="list-row"
      {...props}
    />
  )
}

interface ListRowLinkProps extends React.ComponentProps<typeof Link> {
  separator?: Separator
}

// A whole row that is one link, with the shared hover and focus treatment.
function ListRowLink({
  separator = 'none',
  className,
  ...props
}: Readonly<ListRowLinkProps>) {
  return (
    <Link
      className={cn(
        'hover:bg-muted focus-visible:ring-ring/50 transition-colors focus-visible:ring-[3px] focus-visible:outline-none',
        SEPARATORS[separator],
        className
      )}
      data-slot="list-row-link"
      {...props}
    />
  )
}

export { ListRow, ListRowLink }
