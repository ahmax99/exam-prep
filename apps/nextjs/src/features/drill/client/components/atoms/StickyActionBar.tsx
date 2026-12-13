interface StickyActionBarProps {
  children: React.ReactNode
}

// Pinned to the bottom of the screen on phones, inline from md up.
function StickyActionBar({ children }: Readonly<StickyActionBarProps>) {
  return (
    <div
      className="bg-card border-border fixed inset-x-0 bottom-0 z-30 flex items-center gap-3.5 border-t p-4 md:static md:mt-8 md:border-0 md:bg-transparent md:p-0"
      data-slot="sticky-action-bar"
    >
      {children}
    </div>
  )
}

export { StickyActionBar }
