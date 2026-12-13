import { z } from 'zod'

import {
  requireScopeValue,
  scopeKindSchema,
  scopeValueSchema
} from '@/features/drill/schemas/startRun.schema'

export const drillLauncherParamsSchema = z
  .object({
    scopeKind: scopeKindSchema,
    scopeValue: scopeValueSchema.optional().default(''),

    // Preselects the session size on the setup screen.
    limit: z.coerce.number().int().min(1).optional().catch(undefined)
  })
  .superRefine(requireScopeValue)

export type DrillLauncherParams = z.infer<typeof drillLauncherParamsSchema>
