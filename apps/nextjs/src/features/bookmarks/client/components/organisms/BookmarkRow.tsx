'use client'

import { useRouter } from 'next/navigation'

import { toast } from 'sonner'

import { ListRow, Text } from '@/components/atoms'
import { RemoveBookmarkButton } from '@/features/bookmarks/client/components/atoms/RemoveBookmarkButton'
import { BookmarkAnswer } from '@/features/bookmarks/client/components/molecules/BookmarkAnswer'
import { BookmarkMeta } from '@/features/bookmarks/client/components/molecules/BookmarkMeta'
import { removeBookmark } from '@/features/bookmarks/client/lib/removeBookmark'
import { setBookmark } from '@/features/bookmarks/client/lib/setBookmark'
import type { BookmarkListItem } from '@/features/bookmarks/server/api'
import { PromptText } from '@/features/drill/client/components/atoms/PromptText'
import { usePendingAction } from '@/hooks/usePendingAction'

interface BookmarkRowProps {
  item: BookmarkListItem
}

function BookmarkRow({ item }: Readonly<BookmarkRowProps>) {
  const router = useRouter()
  const removing = usePendingAction()

  const undoRemove = () => {
    setBookmark({ questionId: item.questionId, note: item.note }).match(
      () => router.refresh(),
      (error) => toast.error(error.message)
    )
  }

  const onRemove = () =>
    removing.run(() => removeBookmark(item.questionId), {
      onSuccess: () => {
        router.refresh()
        toast.success('Bookmark removed', {
          action: { label: 'Undo', onClick: undoRemove }
        })
      }
    })

  return (
    <ListRow
      as="li"
      className="flex items-start gap-5 px-6 py-5"
      data-slot="bookmark-row"
      separator="not-first"
    >
      <div className="min-w-0 flex-1">
        <BookmarkMeta
          objective={item.objective}
          state={item.state}
          type={item.type}
        />
        <PromptText className="mt-2.5 min-w-0 break-words" text={item.prompt} />
        <BookmarkAnswer item={item} />
        {item.note !== null && (
          <Text
            className="mt-2 min-w-0 break-words"
            data-slot="bookmark-note"
            size="sm"
            tone="muted"
          >
            {item.note}
          </Text>
        )}
      </div>
      <RemoveBookmarkButton disabled={removing.isPending} onClick={onRemove} />
    </ListRow>
  )
}

export { BookmarkRow }
