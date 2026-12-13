import { Text, Title } from '@/components/atoms'

interface CertificationHeadingProps {
  name: string
  vendor: string
}

// Name and vendor; they stack on phones and share a line from sm up.
function CertificationHeading({
  name,
  vendor
}: Readonly<CertificationHeadingProps>) {
  return (
    <div
      className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3"
      data-slot="certification-heading"
    >
      <Title as="span" size="md">
        {name}
      </Title>
      <Text as="span" className="sm:shrink-0" size="sm" tone="muted">
        {vendor}
      </Text>
    </div>
  )
}

export { CertificationHeading }
