import { Numeric, Text } from '@/components/atoms'
import { MasteryChip } from '@/features/bookmarks/client/components/atoms/MasteryChip'
import { QUESTION_TYPE_LABELS } from '@/features/drill/constants'
import type { MasteryState, QuestionType } from '@/lib/prisma'

interface BookmarkMetaProps {
  objective: string
  type: QuestionType
  state: MasteryState | null
}

// Objective, question type and mastery for one saved question.
function BookmarkMeta({ objective, type, state }: Readonly<BookmarkMetaProps>) {
  return (
    <div
      className="flex flex-wrap items-center gap-2.5"
      data-slot="bookmark-meta"
    >
      <Numeric size="11px" tight>
        {objective}
      </Numeric>
      <Text as="span" size="sm" tone="muted">
        {QUESTION_TYPE_LABELS[type]}
      </Text>
      <MasteryChip state={state} />
    </div>
  )
}

export { BookmarkMeta }
