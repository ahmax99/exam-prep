import { z } from 'zod'

export const retryRunSchema = z.object({
  only: z.enum(['all', 'missed'])
})

export type RetryRunInput = z.infer<typeof retryRunSchema>
