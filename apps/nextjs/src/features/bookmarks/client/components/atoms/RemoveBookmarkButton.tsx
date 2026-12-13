'use client'

import { Bookmark } from 'lucide-react'

interface RemoveBookmarkButtonProps {
  disabled: boolean
  onClick: () => void
}

// The filled bookmark glyph on a saved question; pressing it un-saves.
function RemoveBookmarkButton({
  disabled,
  onClick
}: Readonly<RemoveBookmarkButtonProps>) {
  return (
    <button
      aria-label="Remove bookmark"
      className="text-brand hover:text-muted-foreground inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-[4px] transition-colors disabled:opacity-50"
      data-slot="remove-bookmark"
      disabled={disabled}
      type="button"
      onClick={onClick}
    >
      <Bookmark className="size-[17px] fill-current" />
    </button>
  )
}

export { RemoveBookmarkButton }
