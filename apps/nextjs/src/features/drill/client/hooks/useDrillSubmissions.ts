'use client'

import { useState } from 'react'

import type { AnswerVerdict } from '@/features/drill/schemas/answerVerdict.schema'
import { usePendingAction } from '@/hooks/usePendingAction'

import { selfGrade } from '../lib/selfGrade'
import { submitAnswer } from '../lib/submitAnswer'

import type { QuestionState } from './useDrillAnswers'

export type FailedSubmit =
  | { kind: 'answer'; questionId: string; response: string | string[] }
  | {
      kind: 'self-grade'
      questionId: string
      hadIt: boolean
      response: string
    }

interface UseDrillSubmissionsParams {
  runId: string
  patchQuestionState: (
    questionId: string,
    patch: Partial<QuestionState>
  ) => void
  verdictFor: (questionId: string) => AnswerVerdict | null
}

export const useDrillSubmissions = ({
  runId,
  patchQuestionState,
  verdictFor
}: UseDrillSubmissionsParams) => {
  const answer = usePendingAction()
  const selfGrading = usePendingAction()
  const [failedSubmit, setFailedSubmit] = useState<FailedSubmit | null>(null)

  const runSubmitAnswer = (questionId: string, response: string | string[]) => {
    answer.run(
      () => {
        setFailedSubmit(null)
        return submitAnswer({ runId, questionId, response })
      },
      {
        onSuccess: (result) =>
          patchQuestionState(questionId, { verdict: result }),
        onFailure: () =>
          setFailedSubmit({ kind: 'answer', questionId, response })
      }
    )
  }

  const runSelfGrade = (
    questionId: string,
    hadIt: boolean,
    response: string
  ) => {
    const capturedVerdict = verdictFor(questionId)
    selfGrading.run(
      () => {
        setFailedSubmit(null)
        return selfGrade({ runId, questionId, hadIt, response })
      },
      {
        onSuccess: (gradedVerdict) =>
          patchQuestionState(questionId, {
            selfGradeOutcome: hadIt ? 'had-it' : 'missed-it',
            verdict: capturedVerdict
              ? { ...capturedVerdict, verdict: gradedVerdict }
              : capturedVerdict
          }),
        onFailure: () =>
          setFailedSubmit({ kind: 'self-grade', questionId, hadIt, response })
      }
    )
  }

  const retryFailedSubmit = () => {
    if (!failedSubmit) return
    if (failedSubmit.kind === 'answer')
      runSubmitAnswer(failedSubmit.questionId, failedSubmit.response)
    else
      runSelfGrade(
        failedSubmit.questionId,
        failedSubmit.hadIt,
        failedSubmit.response
      )
  }

  return {
    isSubmitting: answer.isPending,
    isSelfGradeSubmitting: selfGrading.isPending,
    failedSubmit,
    runSubmitAnswer,
    runSelfGrade,
    retryFailedSubmit
  }
}
