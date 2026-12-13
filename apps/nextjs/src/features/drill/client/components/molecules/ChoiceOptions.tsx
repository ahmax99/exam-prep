'use client'

import {
  ChoiceOption,
  type ChoiceState
} from '@/features/drill/client/components/atoms/ChoiceOption'
import type { QuestionType } from '@/lib/prisma'

interface ChoiceOptionsProps {
  options: { letter: string; text: string }[]
  type: Extract<QuestionType, 'SINGLE_ANSWER' | 'MULTIPLE_ANSWER'>
  selectedLetters: string[]
  correctLetters: string[] | null
  isAnswered: boolean
  onToggle: (letter: string) => void
}

const resolveState = (params: {
  letter: string
  isSelected: boolean
  isAnswered: boolean
  correctLetters: Set<string> | null
}): ChoiceState => {
  if (!params.isAnswered) return params.isSelected ? 'selected' : 'idle'
  if (params.correctLetters?.has(params.letter)) return 'correct'
  if (params.isSelected) return 'incorrect'
  return 'idle'
}

function ChoiceOptions({
  options,
  type,
  selectedLetters,
  correctLetters,
  isAnswered,
  onToggle
}: Readonly<ChoiceOptionsProps>) {
  const isSingle = type === 'SINGLE_ANSWER'
  const selectedSet = new Set(selectedLetters)
  const correctSet = correctLetters ? new Set(correctLetters) : null

  return (
    <div
      aria-label="Answer options"
      className="flex flex-col gap-2.5"
      data-slot="choice-options"
      role={isSingle ? 'radiogroup' : 'group'}
    >
      {options.map(({ letter, text }) => {
        const isSelected = selectedSet.has(letter)
        return (
          <ChoiceOption
            key={letter}
            checked={isSelected}
            disabled={isAnswered}
            inputType={isSingle ? 'radio' : 'checkbox'}
            letter={letter}
            name={isSingle ? 'drill-option' : undefined}
            state={resolveState({
              letter,
              isSelected,
              isAnswered,
              correctLetters: correctSet
            })}
            text={text}
            onChange={() => onToggle(letter)}
          />
        )
      })}
    </div>
  )
}

export { ChoiceOptions }
