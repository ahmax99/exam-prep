'use client'

import { useEffect, useRef } from 'react'

import { MicroLabel } from '@/components/atoms'
import { AnswerInput } from '@/features/drill/client/components/atoms/AnswerInput'
import { CorrectAnswerReveal } from '@/features/drill/client/components/atoms/CorrectAnswerReveal'
import { ExplanationPanel } from '@/features/drill/client/components/atoms/ExplanationPanel'
import { VerdictMessage } from '@/features/drill/client/components/atoms/VerdictMessage'
import type { AnswerVerdict } from '@/features/drill/schemas/answerVerdict.schema'
import { cn } from '@/utils/mergeClass'

interface FillInFieldProps {
  value: string
  verdict: AnswerVerdict | null
  onChange: (value: string) => void
  onSubmit: () => void
}

function FillInField({
  value,
  verdict,
  onChange,
  onSubmit
}: Readonly<FillInFieldProps>) {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (verdict !== null) inputRef.current?.blur()
  }, [verdict])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') return
    event.preventDefault()
    if (verdict !== null || value.trim() === '') return
    onSubmit()
  }

  const revealed = verdict !== null

  return (
    <div data-slot="fill-in-field">
      {verdict && <VerdictMessage verdict={verdict.verdict} />}

      {verdict && verdict.verdict !== 'matched' && verdict.answerDisplay && (
        <CorrectAnswerReveal answer={verdict.answerDisplay} />
      )}

      <div className={cn(revealed ? 'animate-om-reveal mt-[22px]' : 'mt-4')}>
        {revealed && <MicroLabel>Your answer</MicroLabel>}
        <AnswerInput
          ref={inputRef}
          className={revealed ? 'mt-2' : 'mt-1'}
          readOnly={revealed}
          state={verdict?.verdict ?? 'idle'}
          value={value}
          onChange={onChange}
          onKeyDown={handleKeyDown}
        />
      </div>

      {verdict && (
        <div className="animate-om-reveal">
          <ExplanationPanel explanation={verdict.explanation} />
        </div>
      )}
    </div>
  )
}

export { FillInField }
