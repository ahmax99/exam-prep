import type { StartRunInput } from '@/features/drill/schemas/startRun.schema'

type RecommendedScopeKind = Extract<
  StartRunInput['scopeKind'],
  'MISSED' | 'SHAKY' | 'UNSEEN' | 'EXAM' | 'CERT'
>

export interface DrillRecommendation {
  scopeKind: RecommendedScopeKind
  scopeValue: string
  available: number
  headline: string
}

interface ExamCounts {
  code: string
  missed: number
  shaky: number
  unseen: number
  total: number
}

type FocusCount = 'missed' | 'shaky' | 'unseen'

// Tried in this order: misses, then shaky, then new questions.
const FOCUS_SCOPES: {
  scopeKind: RecommendedScopeKind
  count: FocusCount
  headline: (examCode: string) => string
}[] = [
  {
    scopeKind: 'MISSED',
    count: 'missed',
    headline: (code) => `Start with what you missed in exam ${code}`
  },
  // One correct answer isn't mastery: review before covering new ground.
  {
    scopeKind: 'SHAKY',
    count: 'shaky',
    headline: (code) =>
      `Firm up what you've got right only once in exam ${code}`
  },
  {
    scopeKind: 'UNSEEN',
    count: 'unseen',
    headline: (code) => `Cover new ground in exam ${code}`
  }
]

// Focus scopes are recommended one exam at a time, in the order given, so a
// recommended drill never mixes two exams.
export const recommendDrill = (input: {
  certSlug: string
  questionCount: number
  exams: ExamCounts[]
}): DrillRecommendation => {
  for (const focus of FOCUS_SCOPES) {
    const exam = input.exams.find((candidate) => candidate[focus.count] > 0)
    if (exam)
      return {
        scopeKind: focus.scopeKind,
        scopeValue: exam.code,
        available: exam[focus.count],
        headline: focus.headline(exam.code)
      }
  }

  const [onlyExam] = input.exams
  if (onlyExam && input.exams.length === 1)
    return {
      scopeKind: 'EXAM',
      scopeValue: onlyExam.code,
      available: onlyExam.total,
      headline: `Work through exam ${onlyExam.code}`
    }

  return {
    scopeKind: 'CERT',
    scopeValue: input.certSlug,
    available: input.questionCount,
    headline: 'Work through everything'
  }
}
