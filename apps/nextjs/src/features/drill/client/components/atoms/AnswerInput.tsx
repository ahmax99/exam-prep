'use client'

import type { Ref } from 'react'

import { cn } from '@/utils/mergeClass'

import { fillInFieldVariants } from './AnswerInput.variants'

interface AnswerInputProps {
  value: string
  state: 'idle' | 'matched' | 'no-match' | 'wrong'
  readOnly: boolean
  ref?: Ref<HTMLInputElement>
  className?: string
  onChange: (value: string) => void
  onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => void
}

// The typed-answer box; it turns read-only and takes the verdict's border.
function AnswerInput({
  value,
  state,
  readOnly,
  ref,
  className,
  onChange,
  onKeyDown
}: Readonly<AnswerInputProps>) {
  return (
    <input
      ref={ref}
      aria-label="Your answer"
      autoCapitalize="off"
      autoComplete="off"
      autoCorrect="off"
      autoFocus
      className={cn(className, fillInFieldVariants({ state }))}
      data-slot="answer-input"
      readOnly={readOnly}
      spellCheck={false}
      type="text"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      onKeyDown={onKeyDown}
    />
  )
}

export { AnswerInput }
