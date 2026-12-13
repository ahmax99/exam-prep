'use client'

import { useRef, useState } from 'react'

import type { ResultAsync } from 'neverthrow'
import { toast } from 'sonner'

import type { AppError } from '@/features/error/lib/AppError'

interface PendingCallbacks<T> {
  onSuccess: (value: T) => void
  onFailure?: (error: AppError) => void
  // For a success that navigates away: stay pending so it can't fire twice.
  staysPendingOnSuccess?: boolean
}

// One request at a time: a call while one is in flight is ignored, and a
// failure is toasted.
export const usePendingAction = () => {
  const [isPending, setIsPending] = useState(false)
  const isPendingRef = useRef(false)

  const settle = () => {
    isPendingRef.current = false
    setIsPending(false)
  }

  const run = <T>(
    start: () => ResultAsync<T, AppError>,
    { onSuccess, onFailure, staysPendingOnSuccess = false }: PendingCallbacks<T>
  ) => {
    if (isPendingRef.current) return
    isPendingRef.current = true
    setIsPending(true)

    void start().match(
      (value) => {
        if (!staysPendingOnSuccess) settle()
        onSuccess(value)
      },
      (error) => {
        settle()
        onFailure?.(error)
        toast.error(error.message)
      }
    )
  }

  return { isPending, run }
}
