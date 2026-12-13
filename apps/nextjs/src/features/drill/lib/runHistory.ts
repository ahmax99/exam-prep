import { toPercent } from '@/utils/toPercent'

export const runDateFormatter = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'medium',
  timeStyle: 'short'
})

export type RunCompletion =
  | { kind: 'complete' }
  | { kind: 'in-progress' }
  | { kind: 'incomplete'; skipped: number }

// Complete means every question was answered; finishing early leaves skips.
export const runCompletion = (run: {
  finishedAt: Date | null
  answered: number
  total: number
}): RunCompletion => {
  if (run.answered >= run.total) return { kind: 'complete' }
  if (run.finishedAt === null) return { kind: 'in-progress' }
  return { kind: 'incomplete', skipped: run.total - run.answered }
}

export type HistoryDelta =
  | { direction: 'up' | 'down'; points: number }
  | { direction: 'even'; points: 0 }
  | null

export interface HistoryRow {
  id: string
  startedAt: Date
  score: number
  total: number
  percent: number
  delta: HistoryDelta
  completion: RunCompletion
  isCurrent: boolean
}

interface HistoryRun {
  id: string
  startedAt: Date
  finishedAt: Date | null
  score: number
  answered: number
  total: number
}

const percentOf = (run: HistoryRun) => toPercent(run.score, run.total)

const historyDelta = (
  run: HistoryRun,
  previous: HistoryRun | undefined
): HistoryDelta => {
  if (!previous) return null
  const points = percentOf(run) - percentOf(previous)
  if (points === 0) return { direction: 'even', points: 0 }
  return { direction: points > 0 ? 'up' : 'down', points }
}

// `runs` is newest first, so each run's predecessor is the next entry.
export const toHistoryRows = (
  runs: HistoryRun[],
  currentRunId: string
): HistoryRow[] =>
  runs.map((run, index) => ({
    id: run.id,
    startedAt: run.startedAt,
    score: run.score,
    total: run.total,
    percent: percentOf(run),
    delta: historyDelta(run, runs[index + 1]),
    completion: runCompletion(run),
    isCurrent: run.id === currentRunId
  }))
