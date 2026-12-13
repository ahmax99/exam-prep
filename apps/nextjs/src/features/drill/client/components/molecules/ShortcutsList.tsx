import { ShortcutItem } from '@/features/drill/client/components/atoms/ShortcutItem'
import type { Shortcut } from '@/features/drill/lib/shortcuts'

interface ShortcutsListProps {
  shortcuts: Shortcut[]
}

function ShortcutsList({ shortcuts }: Readonly<ShortcutsListProps>) {
  return (
    <dl className="flex flex-col gap-2" data-slot="shortcuts-list">
      {shortcuts.map((shortcut) => (
        <ShortcutItem
          key={shortcut.combo}
          combo={shortcut.combo}
          description={shortcut.description}
        />
      ))}
    </dl>
  )
}

export { ShortcutsList }
