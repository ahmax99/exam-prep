import { cn } from '@/utils/mergeClass'

interface ShortcutHintProps {
  keyLabel: string
  // Quieter than the button label, for secondary actions.
  muted?: boolean
  className?: string
}

const ShortcutHint = ({
  keyLabel,
  muted = false,
  className
}: Readonly<ShortcutHintProps>) => (
  <span
    aria-hidden="true"
    className={cn(
      'hidden font-mono text-[10px] md:inline',
      muted && 'text-muted-foreground',
      className
    )}
    data-slot="shortcut-hint"
  >
    {keyLabel}
  </span>
)

export { ShortcutHint }
