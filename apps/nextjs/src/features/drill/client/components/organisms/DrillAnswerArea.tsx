'use client'

import type { QuestionType } from '@/lib/prisma'

import type { AnswerVerdict } from '../../../schemas/answerVerdict.schema'
import { ExplanationPanel } from '../atoms/ExplanationPanel'
import { ChoiceOptions } from '../molecules/ChoiceOptions'
import { FillInField } from '../molecules/FillInField'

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
