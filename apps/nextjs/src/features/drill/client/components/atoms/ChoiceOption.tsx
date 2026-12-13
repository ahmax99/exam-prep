'use client'

import { cn } from '@/utils/mergeClass'

import {
  choiceLetterVariants,
  choiceOptionVariants
} from './ChoiceOption.variants'
import { PromptMarkdown } from './PromptMarkdown'

type ChoiceState = 'idle' | 'selected' | 'correct' | 'incorrect'

interface ChoiceOptionProps {
  letter: string
  text: string
  state: ChoiceState
  inputType: 'radio' | 'checkbox'
  name?: string
  checked: boolean
  disabled: boolean
  onChange: () => void
}

// One answer option: a visually hidden input inside its styled label.
function ChoiceOption({
  letter,
  text,
  state,
  inputType,
  name,
  checked,
  disabled,
  onChange
}: Readonly<ChoiceOptionProps>) {
  return (
    <label
      className={cn(choiceOptionVariants({ state }))}
      data-slot="choice-option"
    >
      <input
        checked={checked}
        className="sr-only"
        disabled={disabled}
        name={name}
        type={inputType}
        onChange={onChange}
      />
      <span className={cn(choiceLetterVariants({ state }))}>{letter}</span>
      <span
        className={cn(
          'min-w-0 flex-1 text-base leading-[1.6]',
          state === 'selected' && 'font-medium'
        )}
      >
        <PromptMarkdown text={text} />
      </span>
      {state === 'correct' && (
        <span className="text-success ml-auto shrink-0 text-[13px] font-medium">
          Correct answer
        </span>
      )}
      {state === 'incorrect' && (
        <span className="text-destructive ml-auto shrink-0 text-[13px] font-medium">
          Your answer
        </span>
      )}
    </label>
  )
}

export { ChoiceOption }
export type { ChoiceState }
