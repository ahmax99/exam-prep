'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'

import { Button, ShortcutHint } from '@/components/atoms'
import { useShortcutKeys } from '@/features/drill/client/hooks/useShortcutKeys'
import { retryRun } from '@/features/drill/client/lib/startRun'
import { drillHref } from '@/features/drill/lib/drillHref'
import type { RetryRunInput } from '@/features/drill/schemas/retryRun.schema'
import { usePendingAction } from '@/hooks/usePendingAction'

interface SummaryActionsProps {
  runId: string
  certSlug: string
  missedCount: number
  // Null when the run has no misses; otherwise the exam to drill weak spots in.
  weakSpotsExamCode: string | null
}

function SummaryActions({
  runId,
  certSlug,
  missedCount,
  weakSpotsExamCode
}: Readonly<SummaryActionsProps>) {
  const router = useRouter()

  const starting = usePendingAction()

  const retry = (only: RetryRunInput['only']) =>
    starting.run(() => retryRun(runId, only), {
      onSuccess: (run) => router.push(`/${certSlug}/drill/${run.id}`),
      staysPendingOnSuccess: true
    })

  const hasMisses = missedCount > 0
  const weakSpotsHref =
    weakSpotsExamCode === null
      ? null
      : drillHref(certSlug, {
          scopeKind: 'MISSED',
          scopeValue: weakSpotsExamCode
        })

  useShortcutKeys([
    {
      keys: ['M'],
      combo: 'M',
      description: 'Retry the missed',
      run: hasMisses ? () => retry('missed') : null
    },
    {
      keys: ['R'],
      combo: 'R',
      description: 'Retry same set',
      run: () => retry('all')
    },
    {
      keys: ['W'],
      combo: 'W',
      description: 'All misses in the exam',
      run: weakSpotsHref ? () => router.push(weakSpotsHref) : null
    }
  ])

  return (
    <div
      className="mt-[30px] flex flex-wrap gap-3.5"
      data-slot="summary-actions"
    >
      {hasMisses && (
        <Button
          className="flex-1 md:flex-none"
          variant="brand"
          onClick={() => retry('missed')}
        >
          Retry the {missedCount} you missed
          <ShortcutHint keyLabel="M" />
        </Button>
      )}
      <Button
        className="flex-1 md:flex-none"
        variant={hasMisses ? 'outline' : 'brand'}
        onClick={() => retry('all')}
      >
        Retry same set
        <ShortcutHint
          className={hasMisses ? 'text-muted-foreground' : undefined}
          keyLabel="R"
        />
      </Button>
      {weakSpotsHref && (
        <Button
          className="flex-1 md:flex-none"
          nativeButton={false}
          render={<Link href={weakSpotsHref} />}
          variant="outline"
        >
          All misses in exam {weakSpotsExamCode}
          <ShortcutHint className="text-muted-foreground" keyLabel="W" />
        </Button>
      )}
    </div>
  )
}

export { SummaryActions }
