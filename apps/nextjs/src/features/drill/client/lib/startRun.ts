import ky from 'ky'

import { catchAsyncError } from '@/features/error/utils/catchError'
import { parseResponse } from '@/features/error/utils/parseResponse'

import type { RetryRunInput } from '../../schemas/retryRun.schema'
import { runCreatedSchema } from '../../schemas/runCreated.schema'
import type { StartRunInput } from '../../schemas/startRun.schema'

const parseRunCreated = parseResponse(
  runCreatedSchema,
  'Unexpected run response'
)

export const startRun = (input: StartRunInput) =>
  catchAsyncError(
    ky.post('/api/drill/runs', { json: input }).json<unknown>()
  ).andThen(parseRunCreated)

export const retryRun = (runId: string, only: RetryRunInput['only']) =>
  catchAsyncError(
    ky
      .post(`/api/drill/runs/${runId}/retry`, { json: { only } })
      .json<unknown>()
  ).andThen(parseRunCreated)
