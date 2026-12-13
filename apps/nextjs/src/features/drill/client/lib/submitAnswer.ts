import ky from 'ky'

import { catchAsyncError } from '@/features/error/utils/catchError'
import { parseResponse } from '@/features/error/utils/parseResponse'

import { answerVerdictSchema } from '../../schemas/answerVerdict.schema'

interface SubmitAnswerParams {
  runId: string
  questionId: string
  response: string | string[]
}

export const submitAnswer = ({
  runId,
  questionId,
  response
}: SubmitAnswerParams) =>
  catchAsyncError(
    ky
      .post(`/api/drill/runs/${runId}/answers`, {
        json: { questionId, response }
      })
      .json<unknown>()
  ).andThen(parseResponse(answerVerdictSchema, 'Unexpected answer response'))
