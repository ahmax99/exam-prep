import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ArrowLeft } from 'lucide-react'

import { Button } from '@/components/atoms'
import { PageTemplate } from '@/components/layout'
import { requireCertification } from '@/features/catalog/server/api'
import { describeScope } from '@/features/drill/lib/scopeDescription'
import { defaultSessionSize } from '@/features/drill/lib/sessionSize'
import { drillLauncherParamsSchema } from '@/features/drill/schemas/drillLauncherParams.schema'
import { getDrillSetup } from '@/features/drill/server/api'
import { DrillSetup } from '@/features/drill/server/components/organisms/DrillSetup'
import { catchAsyncError } from '@/features/error/utils/catchError'
import { generatePageMetadata } from '@/features/metadata/utils/generatePageMetadata'

export const dynamic = 'force-dynamic'

export const generateMetadata = () =>
  generatePageMetadata({
    title: 'Start a drill',
    description: 'Pick a session size, or resume an unfinished run.'
  })

interface DrillLauncherPageProps {
  params: Promise<{ cert: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

const emptyScope = (certSlug: string) => (
  <PageTemplate>
    <div data-slot="drill-launcher-empty">
      <h1 className="text-2xl font-semibold tracking-tight">
        Nothing to drill
      </h1>
      <p className="text-prose-foreground mt-3 max-w-[56ch] text-[15px] leading-[1.6]">
        No questions match this scope right now. Pick another topic or exam to
        get a queue going.
      </p>
      <Button
        className="mt-6"
        nativeButton={false}
        render={<Link href={`/${certSlug}`} />}
        variant="outline"
      >
        <ArrowLeft />
        Back to the certification
      </Button>
    </div>
  </PageTemplate>
)

export default async function DrillLauncherPage({
  params,
  searchParams
}: Readonly<DrillLauncherPageProps>) {
  const certification = await requireCertification((await params).cert)
  const cert = certification.slug

  const parsedScope = drillLauncherParamsSchema.safeParse(await searchParams)
  if (!parsedScope.success) notFound()

  const { limit, ...scope } = parsedScope.data
  const setupResult = await catchAsyncError(
    getDrillSetup({ ...scope, certSlug: cert })
  )
  if (setupResult.isErr()) {
    if (setupResult.error.code === 'BAD_REQUEST') notFound()
    throw setupResult.error
  }

  const { available, resumable } = setupResult.value
  if (available === 0) return emptyScope(cert)

  return (
    <PageTemplate
      back={{ href: `/${cert}`, label: `Back to ${certification.name}` }}
    >
      <DrillSetup
        available={available}
        certSlug={cert}
        description={describeScope(scope.scopeKind, scope.scopeValue, cert)}
        initialSize={defaultSessionSize(available, limit)}
        resumable={resumable}
        scope={{ ...scope, certSlug: cert }}
      />
    </PageTemplate>
  )
}
