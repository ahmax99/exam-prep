import { AnswerChip } from '@/features/drill/client/components/atoms/AnswerChip'
import { ExplanationPanel } from '@/features/drill/client/components/atoms/ExplanationPanel'
import { PromptMarkdown } from '@/features/drill/client/components/atoms/PromptMarkdown'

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

interface MissReviewProps {
  misses: MissDetail[]
}

interface AnswerRowProps {
  label: string
  children: React.ReactNode
}

const AnswerRow = ({ label, children }: Readonly<AnswerRowProps>) => (
  <p className="flex items-baseline gap-2.5 text-sm">
    <span className="text-muted-foreground w-[104px] shrink-0">{label}</span>
    {children}
  </p>
)

function MissReview({ misses }: Readonly<MissReviewProps>) {
  if (misses.length === 0) return null

  return (
    <section
      className="border-border bg-card mt-5 rounded-lg border px-7 py-[26px]"
      data-slot="miss-review"
    >
      <h2 className="text-lg font-semibold tracking-tight">
        {misses.length === 1
          ? '1 question to review'
          : `${misses.length} questions to review`}
      </h2>

      {misses.map((miss) => (
        <article
          key={miss.id}
          className="border-row-border mt-6 border-t pt-6 first-of-type:mt-5 first-of-type:border-0 first-of-type:pt-0"
        >
          <p className="max-w-[70ch] text-base leading-[1.55]">
            <PromptMarkdown text={miss.prompt} />
          </p>
          <div className="mt-3 flex flex-col gap-1.5">
            <AnswerRow label="Your answer">
              {miss.response === null ? (
                <span className="text-muted-foreground">
                  no answer recorded
                </span>
              ) : (
                <AnswerChip tone="yours">
                  {miss.options.length > 0
                    ? withOptionText(miss.response.split(','), miss)
                    : miss.response}
                </AnswerChip>
              )}
            </AnswerRow>
            <AnswerRow label="Correct answer">
              <AnswerChip tone="correct">
                {miss.answerDisplay ??
                  withOptionText(miss.correctLetters, miss)}
              </AnswerChip>
            </AnswerRow>
          </div>
          <ExplanationPanel
            className="mt-3.5 px-4 py-3.5"
            explanation={miss.explanation}
            isRegion={false}
          />
        </article>
      ))}
    </section>
  )
}

export { MissReview }
