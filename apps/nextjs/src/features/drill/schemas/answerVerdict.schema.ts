import { z } from 'zod'

export const answerVerdictSchema = z.object({
  verdict: z.enum(['matched', 'wrong', 'no-match']),
  correctLetters: z.array(z.string()),
  answerDisplay: z.string().nullable(),
  explanation: z.string()
})

export type AnswerVerdict = z.infer<typeof answerVerdictSchema>
