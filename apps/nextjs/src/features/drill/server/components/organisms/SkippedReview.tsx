import Link from 'next/link'

import { ArrowRight } from 'lucide-react'

import { Button, Panel, Text, Title } from '@/components/atoms'
import { SkippedQuestionLink } from '@/features/drill/server/components/atoms/SkippedQuestionLink'

interface SkippedDetail {
  id: string
  objective: string
  prompt: string
  position: number
}

interface SkippedReviewProps {
  skipped: SkippedDetail[]
  certSlug: string
  runId: string
  total: number
}

function SkippedReview({
  skipped,
  certSlug,
  runId,
  total
}: Readonly<SkippedReviewProps>) {
  if (skipped.length === 0) return null

  return (
    <Panel
      as="section"
      className="mt-5 px-7 py-[26px]"
      data-slot="skipped-review"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <Title size="lg">
            {skipped.length === 1
              ? '1 question you skipped'
              : `${skipped.length} questions you skipped`}
          </Title>
          <Text className="mt-1.5" size="sm" tone="muted">
            Answer them back to back, or pick one.
          </Text>
        </div>
        <Button
          nativeButton={false}
          render={<Link href={`/${certSlug}/drill/${runId}`} />}
          variant="outline"
        >
          {skipped.length === 1 ? 'Answer it' : `Answer all ${skipped.length}`}
          <ArrowRight />
        </Button>
      </div>

      <ol className="mt-4 flex flex-col gap-0.5">
        {skipped.map((question) => (
          <li key={question.id}>
            <SkippedQuestionLink
              href={`/${certSlug}/drill/${runId}?q=${question.id}`}
              objective={question.objective}
              position={question.position}
              prompt={question.prompt}
              total={total}
            />
          </li>
        ))}
      </ol>
    </Panel>
  )
}

export { SkippedReview }
