import { cookies } from 'next/headers'

import {
  AppSidebar,
  BottomTabBar,
  PageHeader,
  type AppSidebarPracticeItem
} from '@/components/layout'
import { SidebarProvider } from '@/components/organisms/Sidebar'
import { countBookmarks } from '@/features/bookmarks/server/api'
import { getCertifications } from '@/features/catalog/server/api'
import { drillHref } from '@/features/drill/lib/drillHref'
import { getDashboard, type ExamMastery } from '@/features/progress/server/api'

export const dynamic = 'force-dynamic'

// Counts take the mastery-state verdict colour (DESIGN.md, Tier 3).
const SCOPE_TONES: Record<
  'MISSED' | 'SHAKY' | 'UNSEEN',
  AppSidebarPracticeItem['tone']
> = {
  MISSED: 'destructive',
  SHAKY: 'warning',
  UNSEEN: undefined
}

export default async function PublicLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  const [certifications, dashboard, cookieStore] = await Promise.all([
    getCertifications(),
    getDashboard(),
    cookies()
  ])

  const primaryCertSlug = certifications[0]?.slug
  const primaryMastery = dashboard.find(
    (entry) => entry.slug === primaryCertSlug
  )
  const bookmarkCount = primaryCertSlug
    ? await countBookmarks(primaryCertSlug)
    : null
  const savedHref = primaryCertSlug ? `/${primaryCertSlug}/bookmarks` : null
  const runsHref = primaryCertSlug ? `/${primaryCertSlug}/runs` : null
  const sidebarOpen = cookieStore.get('sidebar_state')?.value !== 'false'

  // One row per exam, so a Missed, Shaky or Never seen drill never mixes exams.
  const examItems = (
    label: string,
    scopeKind: 'MISSED' | 'SHAKY' | 'UNSEEN',
    countOf: (exam: ExamMastery) => number
  ): AppSidebarPracticeItem[] => {
    const exams = primaryMastery?.exams ?? []
    return primaryCertSlug
      ? exams.map((exam) => ({
          label: exams.length > 1 ? `${label} · ${exam.code}` : label,
          count: countOf(exam),
          href: drillHref(primaryCertSlug, {
            scopeKind,
            scopeValue: exam.code
          }),
          tone: SCOPE_TONES[scopeKind]
        }))
      : []
  }

  const practiceItems: AppSidebarPracticeItem[] = primaryCertSlug
    ? [
        ...examItems('Missed', 'MISSED', (exam) => exam.missed),
        ...examItems('Shaky', 'SHAKY', (exam) => exam.shaky),
        ...examItems('Never seen', 'UNSEEN', (exam) => exam.unseen),
        { label: 'Bookmarked', count: bookmarkCount, href: savedHref! },
        { label: 'Past runs', count: null, href: runsHref! }
      ]
    : []

  return (
    <SidebarProvider className="flex-col" defaultOpen={sidebarOpen}>
      <PageHeader />
      <div className="flex flex-1">
        <AppSidebar
          certifications={certifications.map((certification) => ({
            slug: certification.slug,
            name: certification.name,
            questionCount: certification.questionCount
          }))}
          practiceItems={practiceItems}
        />
        <main
          className="pb-bottom-nav min-w-0 flex-1 lg:pb-0"
          id="main-content"
          tabIndex={-1}
        >
          {children}
        </main>
      </div>
      <BottomTabBar runsHref={runsHref} savedHref={savedHref} />
    </SidebarProvider>
  )
}
