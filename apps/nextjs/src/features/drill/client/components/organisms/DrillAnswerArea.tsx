'use client'

import { ExplanationPanel } from '@/features/drill/client/components/atoms/ExplanationPanel'
import { ChoiceOptions } from '@/features/drill/client/components/molecules/ChoiceOptions'
import { FillInField } from '@/features/drill/client/components/molecules/FillInField'
import type { AnswerVerdict } from '@/features/drill/schemas/answerVerdict.schema'
import type { QuestionType } from '@/lib/prisma'

interface DrillAnswerAreaProps {
  questionId: string
  type: QuestionType
  options: { letter: string; text: string }[]
  selectedLetters: string[]
  fillInValue: string
  verdict: AnswerVerdict | null
  isAnswered: boolean
  onToggle: (letter: string) => void
  onFillInChange: (value: string) => void
  onSubmit: () => void
}

function DrillAnswerArea({
  questionId,
  type,
  options,
  selectedLetters,
  fillInValue,
  verdict,
  isAnswered,
  onToggle,
  onFillInChange,
  onSubmit
}: Readonly<DrillAnswerAreaProps>) {
  if (type === 'FILL_IN') {
    return (
      <FillInField
        key={questionId}
        value={fillInValue}
        verdict={verdict}
        onChange={onFillInChange}
        onSubmit={onSubmit}
      />
    )
  }

  return (
    <>
      <ChoiceOptions
        correctLetters={verdict?.correctLetters ?? null}
        isAnswered={isAnswered}
        options={options}
        selectedLetters={selectedLetters}
        type={type}
        onToggle={onToggle}
      />
      {verdict && <ExplanationPanel explanation={verdict.explanation} />}
    </>
  )
}

export { DrillAnswerArea }
