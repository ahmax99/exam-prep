// The dot between items in a meta line.
function MetaSeparator() {
  return (
    <span
      aria-hidden="true"
      className="bg-neutral size-[3px] rounded-full"
      data-slot="meta-separator"
    />
  )
}

export { MetaSeparator }
