'use client'

import { useRouter } from 'next/navigation'

import { ArrowRight } from 'lucide-react'

import { Button } from '@/components/atoms'
import { startRun } from '@/features/drill/client/lib/startRun'
import { usePendingAction } from '@/hooks/usePendingAction'

interface DrillBookmarksButtonProps {
  certSlug: string
  count: number
  /** Limits the drill to one exam's bookmarks; omit for every exam. */
  examCode?: string
}

function DrillBookmarksButton({
  certSlug,
  count,
  examCode = ''
}: Readonly<DrillBookmarksButtonProps>) {
  const router = useRouter()
  const starting = usePendingAction()

  if (count === 0) return null

  const onClick = () =>
    starting.run(
      () =>
        startRun({
          scopeKind: 'BOOKMARKS',
          scopeValue: examCode,
          certSlug,
          limit: count
        }),
      {
        onSuccess: ({ id }) => router.push(`/${certSlug}/drill/${id}`),
        staysPendingOnSuccess: true
      }
    )

  return (
    <Button
      className="w-full lg:w-fit"
      data-slot="drill-all-bookmarks"
      disabled={starting.isPending}
      variant="brand"
      onClick={onClick}
    >
      Drill {count}
      <ArrowRight aria-hidden="true" className="size-4" />
    </Button>
  )
}

export { DrillBookmarksButton }
