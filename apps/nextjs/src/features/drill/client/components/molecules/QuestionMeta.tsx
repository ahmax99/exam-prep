'use client'

import type { Ref } from 'react'

import { Text } from '@/components/atoms'
import { BookmarkToggle } from '@/features/bookmarks/client/components/atoms/BookmarkToggle'
import { MetaSeparator } from '@/features/drill/client/components/atoms/MetaSeparator'
import { ObjectiveTag } from '@/features/drill/client/components/atoms/ObjectiveTag'
import { QUESTION_TYPE_LABELS } from '@/features/drill/constants'
import type { QuestionType } from '@/lib/prisma'

interface QuestionMetaProps {
  questionId: string
  objective: string
  topic: string
  type: QuestionType
  timesSeen: number
  initialBookmarked: boolean
  toggleRef?: Ref<HTMLButtonElement>
}

const ordinal = (value: number) => {
  const remainder100 = value % 100
  if (remainder100 >= 11 && remainder100 <= 13) return `${value}th`
  switch (value % 10) {
    case 1:
      return `${value}st`
    case 2:
      return `${value}nd`
    case 3:
      return `${value}rd`
    default:
      return `${value}th`
  }
}

function QuestionMeta({
  questionId,
  objective,
  topic,
  type,
  timesSeen,
  initialBookmarked,
  toggleRef
}: Readonly<QuestionMetaProps>) {
  return (
    <Text
      as="div"
      className="flex items-start gap-3.5"
      data-slot="question-meta"
      size="sm"
      tone="muted"
    >
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2.5">
        <ObjectiveTag objective={objective} />
        <span className="min-w-0 truncate">{topic}</span>
        <MetaSeparator />
        <span className="whitespace-nowrap">{QUESTION_TYPE_LABELS[type]}</span>
        {timesSeen >= 1 && (
          <>
            <MetaSeparator />
            <span className="whitespace-nowrap">
              {ordinal(timesSeen + 1)} time seen
            </span>
          </>
        )}
      </div>
      <span className="shrink-0">
        <BookmarkToggle
          key={questionId}
          initialBookmarked={initialBookmarked}
          questionId={questionId}
          ref={toggleRef}
        />
      </span>
    </Text>
  )
}

export { QuestionMeta }
