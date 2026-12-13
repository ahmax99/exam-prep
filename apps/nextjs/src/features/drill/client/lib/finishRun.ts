import ky from 'ky'

import { catchAsyncError } from '@/features/error/utils/catchError'

export const finishRun = (runId: string) =>
  catchAsyncError(
    ky.post(`/api/drill/runs/${runId}/finish`).then(() => undefined)
  )
