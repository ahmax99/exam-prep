import { z } from 'zod'

import { startRunSchema } from '@/features/drill/schemas/startRun.schema'

export const drillLauncherParamsSchema = z.object({
  scopeKind: startRunSchema.shape.scopeKind,
  scopeValue: startRunSchema.shape.scopeValue.optional().default(''),

  // Preselects the session size on the setup screen.
  limit: z.coerce.number().int().min(1).optional().catch(undefined)
})

export type DrillLauncherParams = z.infer<typeof drillLauncherParamsSchema>
