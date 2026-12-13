interface ObjectiveTagProps {
  objective: string
}

// The exam objective a question belongs to, such as 103.1.
function ObjectiveTag({ objective }: Readonly<ObjectiveTagProps>) {
  return (
    <span
      className="bg-accent text-accent-foreground inline-flex h-[22px] items-center rounded-[3px] px-2 font-mono text-[10px] font-medium whitespace-nowrap"
      data-slot="objective-tag"
    >
      {objective}
    </span>
  )
}

export { ObjectiveTag }
