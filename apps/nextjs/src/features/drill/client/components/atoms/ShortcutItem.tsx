interface ShortcutItemProps {
  combo: string
  description: string
}

// One key and what it does, as a term in a <dl>.
function ShortcutItem({ combo, description }: Readonly<ShortcutItemProps>) {
  return (
    <div className="flex items-baseline gap-3" data-slot="shortcut-item">
      <dt className="w-[30px] shrink-0 font-mono text-[10px]">{combo}</dt>
      <dd className="text-muted-foreground m-0 text-[13px]">{description}</dd>
    </div>
  )
}

export { ShortcutItem }
