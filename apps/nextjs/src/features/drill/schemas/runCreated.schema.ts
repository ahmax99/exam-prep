import { z } from 'zod'

import { idSchema } from './run.schema'

export const runCreatedSchema = z.object({ id: idSchema })
export type RunCreated = z.infer<typeof runCreatedSchema>
