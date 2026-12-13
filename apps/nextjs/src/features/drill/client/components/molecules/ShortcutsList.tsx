import type { Shortcut } from '../../../lib/shortcuts'
import { ShortcutItem } from '../atoms/ShortcutItem'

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
