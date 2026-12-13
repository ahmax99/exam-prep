import { notFound, redirect } from 'next/navigation'

import { DrillCard } from '@/features/drill/client/components/DrillCard'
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
  const isAnswered = (question: (typeof questions)[number]) =>
    question.earlierAnswer !== null

  // A finished run is reopened only to answer its skips, so queue just those.
  const isSkippedReview = run.finishedAt !== null
  const queue = isSkippedReview
    ? questions.filter((question) => !isAnswered(question))
    : questions

  const requestedIndex = queue.findIndex(
    (question) => question.id === requestedQuestionId && !isAnswered(question)
  )
  const startIndex =
    requestedIndex === -1
      ? queue.findIndex((question) => !isAnswered(question))
      : requestedIndex

  if (startIndex === -1) redirect(`/${cert}/drill/${runId}/summary`)

  const lastAnsweredIndex = queue.reduce(
    (last, question, index) => (isAnswered(question) ? index : last),
    -1
  )
  const frontier = isSkippedReview ? 0 : lastAnsweredIndex + 1

  const initialAnswers = Object.fromEntries(
    queue.flatMap((question) =>
      question.earlierAnswer ? [[question.id, question.earlierAnswer]] : []
    )
  )

  const drillQuestions = queue.map((question) => ({
    id: question.id,
    objective: question.objective,
    topic: question.topic,
    type: question.type,
    prompt: question.prompt,
    options: question.options,
    timesSeen: question.progress?.timesSeen ?? 0,
    isBookmarked: question.bookmark !== null
  }))

  return (
    <main
      className="px-4 py-6 lg:px-10 lg:py-14"
      data-slot="drill-page"
      id="main-content"
      tabIndex={-1}
    >
      <div className="mx-auto w-full max-w-[1072px]">
        <DrillCard
          initialAnswers={initialAnswers}
          certSlug={cert}
          frontier={frontier}
          questions={drillQuestions}
          runId={runId}
          startIndex={startIndex}
        />
      </div>
    </main>
  )
}
