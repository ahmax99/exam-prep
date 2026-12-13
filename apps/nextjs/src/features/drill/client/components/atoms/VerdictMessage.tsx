import type { AnswerVerdict } from '@/features/drill/schemas/answerVerdict.schema'
import { cn } from '@/utils/mergeClass'

const verdictToneClasses: Record<AnswerVerdict['verdict'], string> = {
  matched: 'text-success',
  'no-match': 'text-warning',
  wrong: 'text-destructive'
}

const verdictLabels: Record<AnswerVerdict['verdict'], string> = {
  matched: 'Matched an accepted answer — recorded as correct.',
  'no-match':
    "We couldn't match this to an accepted answer. That could mean you had it and phrased it differently, or you missed it — self-grade honestly below.",
  wrong: 'Incorrect'
}

interface VerdictMessageProps {
  verdict: AnswerVerdict['verdict']
}

// The one-line outcome of a typed answer, in its verdict colour.
function VerdictMessage({ verdict }: Readonly<VerdictMessageProps>) {
  return (
    <p
      className={cn(
        'animate-om-reveal max-w-[70ch] text-base font-medium',
        verdictToneClasses[verdict]
      )}
      data-slot="verdict-message"
    >
      {verdictLabels[verdict]}
    </p>
  )
}

export { VerdictMessage }
