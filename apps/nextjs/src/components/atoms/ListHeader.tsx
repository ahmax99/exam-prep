import { cn } from '@/utils/mergeClass'

interface ListHeaderProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'div' | 'tr'
}

// The tinted, uppercase column-label strip above a list or table.
function ListHeader({
  as: Element = 'div',
  className,
  ...props
}: Readonly<ListHeaderProps>) {
  return (
    <Element
      className={cn(
        'bg-table-header text-muted-foreground border-border border-b font-mono text-[9px] font-medium tracking-widest uppercase',
        className
      )}
      data-slot="list-header"
      {...props}
    />
  )
}

// A <th> inside a ListHeader row; it keeps the header's weight, not bold.
function ListHeaderCell({
  className,
  ...props
}: Readonly<React.ThHTMLAttributes<HTMLTableCellElement>>) {
  return (
    <th
      className={cn('font-medium', className)}
      data-slot="list-header-cell"
      {...props}
    />
  )
}

export { ListHeader, ListHeaderCell }
