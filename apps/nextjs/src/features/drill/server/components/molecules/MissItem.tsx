import { ListRow, Text } from '@/components/atoms'
import { AnswerChip } from '@/features/drill/client/components/atoms/AnswerChip'
import { AnswerLine } from '@/features/drill/client/components/atoms/AnswerLine'
import { ExplanationPanel } from '@/features/drill/client/components/atoms/ExplanationPanel'
import { PromptText } from '@/features/drill/client/components/atoms/PromptText'

interface MissDetail {
  id: string
  prompt: string
  response: string | null
  correctLetters: string[]
  answerDisplay: string | null
  explanation: string
  options: { letter: string; text: string }[]
}

// Letters alone mean little once options are shuffled per run, so pair them
// with the option text.
const withOptionText = (letters: readonly string[], miss: MissDetail) => {
  const textByLetter = new Map(
    miss.options.map((option) => [option.letter, option.text])
  )
  return letters
    .map((letter) => {
      const text = textByLetter.get(letter)
      return text ? `${letter}. ${text}` : letter
    })
    .join('; ')
}

interface MissItemProps {
  miss: MissDetail
}

// One missed question: the prompt, both answers side by side, and why.
function MissItem({ miss }: Readonly<MissItemProps>) {
  return (
    <ListRow
      as="article"
      className="mt-6 pt-6 first-of-type:mt-5 first-of-type:pt-0"
      data-slot="miss-item"
      separator="not-first-of-type"
    >
      <PromptText className="max-w-[70ch]" text={miss.prompt} />
      <div className="mt-3 flex flex-col gap-1.5">
        <AnswerLine alignLabel label="Your answer">
          {miss.response === null ? (
            <Text as="span" tone="muted">
              no answer recorded
            </Text>
          ) : (
            <AnswerChip tone="yours">
              {miss.options.length > 0
                ? withOptionText(miss.response.split(','), miss)
                : miss.response}
            </AnswerChip>
          )}
        </AnswerLine>
        <AnswerLine alignLabel label="Correct answer">
          <AnswerChip tone="correct">
            {miss.answerDisplay ?? withOptionText(miss.correctLetters, miss)}
          </AnswerChip>
        </AnswerLine>
      </div>
      <ExplanationPanel
        className="mt-3.5 px-4 py-3.5"
        explanation={miss.explanation}
        isRegion={false}
      />
    </ListRow>
  )
}

export { MissItem }
export type { MissDetail }
