import { notFound, redirect } from 'next/navigation'

import { DrillCard } from '@/features/drill/client/components/organisms/DrillCard'
import { planDrillSession } from '@/features/drill/lib/drillSession'
import {
  drillRunSearchParamsSchema,
  idSchema
} from '@/features/drill/schemas/run.schema'
import { getRun } from '@/features/drill/server/api'
import { orNotFound } from '@/features/error/utils/orNotFound'
import { generatePageMetadata } from '@/features/metadata/utils/generatePageMetadata'

export const dynamic = 'force-dynamic'

export const generateMetadata = () =>
  generatePageMetadata({
    title: 'Drill',
    description: 'Answer one question at a time with immediate feedback.'
  })

interface DrillRunPageProps {
  params: Promise<{ cert: string; runId: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function DrillRunPage({
  params,
  searchParams
}: DrillRunPageProps) {
  const { cert, runId } = await params
  const parsedRunId = idSchema.safeParse(runId)
  if (!parsedRunId.success) notFound()

  const parsedSearch = drillRunSearchParamsSchema.safeParse(await searchParams)
  const requestedQuestionId = parsedSearch.success
    ? parsedSearch.data.q
    : undefined

  const { run, questions } = await orNotFound(getRun(parsedRunId.data))
  const session = planDrillSession(questions, {
    isFinished: run.finishedAt !== null,
    requestedId: requestedQuestionId
  })
  if (!session) redirect(`/${cert}/drill/${runId}/summary`)

  return (
    <main
      className="px-4 py-6 lg:px-10 lg:py-14"
      data-slot="drill-page"
      id="main-content"
      tabIndex={-1}
    >
      <div className="mx-auto w-full max-w-[1072px]">
        <DrillCard
          certSlug={cert}
          frontier={session.frontier}
          initialAnswers={session.initialAnswers}
          questions={session.queue.map(
            ({ earlierAnswer: _earlierAnswer, ...question }) => question
          )}
          runId={runId}
          startIndex={session.startIndex}
        />
      </div>
    </main>
  )
}
