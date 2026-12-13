import { AnswerDisclosure } from '@/features/bookmarks/client/components/atoms/AnswerDisclosure'
import { RevealedOption } from '@/features/bookmarks/client/components/atoms/RevealedOption'
import type { BookmarkListItem } from '@/features/bookmarks/server/api'
import { AnswerChip } from '@/features/drill/client/components/atoms/AnswerChip'
import { AnswerLine } from '@/features/drill/client/components/atoms/AnswerLine'
import { ExplanationPanel } from '@/features/drill/client/components/atoms/ExplanationPanel'
import { PromptMarkdown } from '@/features/drill/client/components/atoms/PromptMarkdown'

interface BookmarkAnswerProps {
  item: Pick<
    BookmarkListItem,
    'type' | 'options' | 'correctLetters' | 'answerDisplay' | 'explanation'
  >
}

function BookmarkAnswer({ item }: Readonly<BookmarkAnswerProps>) {
  const correct = new Set(item.correctLetters)
  const isChoice = item.type !== 'FILL_IN' && item.options.length > 0

  return (
    <AnswerDisclosure className="mt-3">
      <div className="mt-1.5 flex flex-col gap-3" data-slot="bookmark-answer">
        {isChoice ? (
          <ul aria-label="Answer options" className="flex flex-col gap-2">
            {item.options.map(({ letter, text }) => (
              <RevealedOption
                key={letter}
                isCorrect={correct.has(letter)}
                letter={letter}
                text={text}
              />
            ))}
          </ul>
        ) : (
          <AnswerLine label="Correct answer">
            <AnswerChip tone="correct">
              <PromptMarkdown
                text={item.answerDisplay ?? item.correctLetters.join(', ')}
              />
            </AnswerChip>
          </AnswerLine>
        )}
        <ExplanationPanel
          className="mt-0 px-4 py-3.5"
          explanation={item.explanation}
          isRegion={false}
        />
      </div>
    </AnswerDisclosure>
  )
}

export { BookmarkAnswer }
