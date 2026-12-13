import { PromptMarkdown } from './PromptMarkdown'

interface QuestionPromptProps {
  text: string
}

// The question being asked, at the largest size on the drill screen.
function QuestionPrompt({ text }: Readonly<QuestionPromptProps>) {
  return (
    <p
      className="mt-[26px] mb-8 max-w-[60ch] text-[22px] leading-[1.24] font-medium tracking-[-0.025em] text-pretty md:text-[29px]"
      data-slot="question-prompt"
    >
      <PromptMarkdown text={text} />
    </p>
  )
}

export { QuestionPrompt }
