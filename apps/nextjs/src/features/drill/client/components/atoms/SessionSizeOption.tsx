'use client'

interface SessionSizeOptionProps {
  value: number
  label: string
  checked: boolean
  onSelect: () => void
}

// One choice of how many questions to drill: a radio styled as a chip.
function SessionSizeOption({
  value,
  label,
  checked,
  onSelect
}: Readonly<SessionSizeOptionProps>) {
  return (
    <label
      className="border-outline text-muted-foreground hover:text-foreground hover:bg-muted has-checked:border-brand has-checked:bg-accent has-checked:text-accent-foreground has-focus-visible:ring-ring/50 inline-flex min-h-11 min-w-14 cursor-pointer items-center justify-center rounded-[4px] border px-4 font-mono text-[13px] font-medium transition-colors has-focus-visible:ring-[3px]"
      data-slot="session-size-option"
    >
      <input
        checked={checked}
        className="sr-only"
        name="session-size"
        type="radio"
        value={value}
        onChange={onSelect}
      />
      {label}
    </label>
  )
}

export { SessionSizeOption }
