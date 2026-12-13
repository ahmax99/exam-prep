import { z } from 'zod'

import { idSchema } from '@/features/drill/schemas/run.schema'

export const selfGradeSchema = z.object({
  questionId: idSchema,
  hadIt: z.boolean(),
  // The typed answer, kept so the run can show it again later.
  response: z.string().trim().max(500).optional()
})

export type SelfGradeInput = z.infer<typeof selfGradeSchema>
