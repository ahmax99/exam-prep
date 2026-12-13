import Link from 'next/link'

interface CertificationCardFrameProps {
  // Omitted while the certification has no questions, so it can't be opened.
  href?: string
  children: React.ReactNode
}

// The dashboard card for one certification: a link, or muted when empty.
function CertificationCardFrame({
  href,
  children
}: Readonly<CertificationCardFrameProps>) {
  if (!href) {
    return (
      <div
        className="border-border bg-card text-muted-foreground flex flex-col gap-3 rounded-lg border px-7 py-6"
        data-slot="certification-card"
      >
        {children}
      </div>
    )
  }

  return (
    <Link
      className="border-border bg-card hover:bg-muted focus-visible:ring-ring/50 flex min-h-11 flex-col gap-[18px] rounded-lg border px-7 py-6 transition-colors focus-visible:ring-[3px] focus-visible:outline-none"
      data-slot="certification-card"
      href={href}
    >
      {children}
    </Link>
  )
}

export { CertificationCardFrame }
