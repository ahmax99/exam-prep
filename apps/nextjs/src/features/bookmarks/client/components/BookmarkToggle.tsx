'use client'

import { useRouter } from 'next/navigation'
import { type Ref, useState } from 'react'

import { Bookmark } from 'lucide-react'

import { removeBookmark } from '@/features/bookmarks/client/lib/removeBookmark'
import { setBookmark } from '@/features/bookmarks/client/lib/setBookmark'
import { usePendingAction } from '@/hooks/usePendingAction'
import { cn } from '@/utils/mergeClass'

interface BookmarkToggleProps {
  questionId: string
  initialBookmarked: boolean
  ref?: Ref<HTMLButtonElement>
  className?: string
}

function BookmarkToggle({
  questionId,
  initialBookmarked,
  ref,
  className
}: Readonly<BookmarkToggleProps>) {
  const router = useRouter()
  const [isBookmarked, setIsBookmarked] = useState(initialBookmarked)

  const saving = usePendingAction()

  // Optimistic: flip now, flip back if the request fails.
  const onClick = () => {
    const previous = isBookmarked
    saving.run(
      () => {
        setIsBookmarked(!previous)
        return previous
          ? removeBookmark(questionId)
          : setBookmark({ questionId })
      },
      {
        onSuccess: () => router.refresh(),
        onFailure: () => setIsBookmarked(previous)
      }
    )
  }

  return (
    <button
      ref={ref}
      aria-label={
        isBookmarked ? 'Bookmarked for revision' : 'Bookmark for revision'
      }
      aria-pressed={isBookmarked}
      className={cn(
        'flex min-h-11 min-w-11 items-center justify-center',
        isBookmarked ? 'text-warning' : 'text-muted-foreground',
        className
      )}
      data-slot="bookmark-toggle"
      type="button"
      onClick={onClick}
    >
      <Bookmark
        className="size-4"
        fill={isBookmarked ? 'currentColor' : 'none'}
      />
    </button>
  )
}

export { BookmarkToggle }
