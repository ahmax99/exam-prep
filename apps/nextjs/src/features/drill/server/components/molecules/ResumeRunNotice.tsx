import Link from 'next/link'

import { ArrowRight } from 'lucide-react'

import { Button, Panel, Text } from '@/components/atoms'
import { runDateFormatter } from '@/features/drill/lib/runHistory'

interface ResumeRunNoticeProps {
  href: string
  startedAt: Date
  answered: number
  total: number
}

// Offers the unfinished run for the same scope before a new one is started.
function ResumeRunNotice({
  href,
  startedAt,
  answered,
  total
}: Readonly<ResumeRunNoticeProps>) {
  return (
    <Panel
      as="section"
      className="mt-8 flex flex-wrap items-center justify-between gap-4 px-6 py-5"
      data-slot="resume-run-notice"
    >
      <div>
        <Text weight="medium">
          You have an unfinished run from {runDateFormatter.format(startedAt)}
        </Text>
        <Text className="mt-1" size="sm" tone="muted">
          <span data-numeric>
            {answered} of {total}
          </span>{' '}
          answered. It keeps the questions picked that day.
        </Text>
      </div>
      <Button
        nativeButton={false}
        render={<Link href={href} />}
        variant="outline"
      >
        Resume, {total - answered} left
        <ArrowRight />
      </Button>
    </Panel>
  )
}

export { ResumeRunNotice }
