'use client'

import Link from 'next/link'

const textActionClassName =
  'text-muted-foreground hover:text-foreground inline-flex min-h-11 items-center px-2 text-sm transition-colors'

interface TextActionButtonProps {
  disabled?: boolean
  onClick: () => void
  children: React.ReactNode
}

// A quiet, label-only action, for leaving a screen rather than acting on it.
function TextActionButton({
  disabled,
  onClick,
  children
}: Readonly<TextActionButtonProps>) {
  return (
    <button
      className={`${textActionClassName} disabled:opacity-50`}
      data-slot="text-action"
      disabled={disabled}
      type="button"
      onClick={onClick}
    >
      {children}
    </button>
  )
}

interface TextActionLinkProps {
  href: string
  children: React.ReactNode
}

function TextActionLink({ href, children }: Readonly<TextActionLinkProps>) {
  return (
    <Link className={textActionClassName} data-slot="text-action" href={href}>
      {children}
    </Link>
  )
}

export { TextActionButton, TextActionLink }
