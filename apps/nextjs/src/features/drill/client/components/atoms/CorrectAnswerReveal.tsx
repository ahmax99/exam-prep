import { MicroLabel } from '@/components/atoms'

import { PromptMarkdown } from './PromptMarkdown'

interface CorrectAnswerRevealProps {
  answer: string
}

// The accepted answer, shown after a typed answer that didn't match it.
function CorrectAnswerReveal({ answer }: Readonly<CorrectAnswerRevealProps>) {
  return (
    <div
      className="border-border animate-om-reveal mt-[22px] border-l-2 pl-[18px]"
      data-slot="correct-answer-reveal"
    >
      <MicroLabel>Correct answer</MicroLabel>
      <p className="mt-2 font-mono text-[22px] leading-snug tracking-[-0.06em]">
        <PromptMarkdown text={answer} />
      </p>
    </div>
  )
}

export { CorrectAnswerReveal }
