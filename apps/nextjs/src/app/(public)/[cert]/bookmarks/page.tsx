import { Empty } from '@/components/atoms'
import { PageTemplate } from '@/components/layout'
import { DrillBookmarksButton } from '@/features/bookmarks/client/components/atoms/DrillBookmarksButton'
import { BookmarkRow } from '@/features/bookmarks/client/components/organisms/BookmarkRow'
import { listBookmarks } from '@/features/bookmarks/server/api'
import { BookmarkExamFilter } from '@/features/bookmarks/server/components/molecules/BookmarkExamFilter'
import { certPageParamsSchema } from '@/features/catalog/schemas/certPageParams.schema'
import { requireCertification } from '@/features/catalog/server/api'
import { generatePageMetadata } from '@/features/metadata/utils/generatePageMetadata'

export const dynamic = 'force-dynamic'

export const generateMetadata = () =>
  generatePageMetadata({
    title: 'Bookmarks',
    description: 'Questions saved for revision.'
  })

interface BookmarksPageProps {
  params: Promise<{ cert: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function BookmarksPage({
  params,
  searchParams
}: Readonly<BookmarksPageProps>) {
  const certification = await requireCertification((await params).cert)
  const cert = certification.slug
  const allItems = await listBookmarks(cert)
  const { exam } = certPageParamsSchema.parse(await searchParams)
  // An unknown exam code falls back to "All" rather than an empty list.
  const examCode = certification.exams.some(
    (candidate) => candidate.code === exam
  )
    ? exam
    : undefined
  const examOptions = certification.exams.map(({ code }) => ({
    code,
    count: allItems.filter((item) => item.examCode === code).length
  }))

  const items =
    examCode === undefined
      ? allItems
      : allItems.filter((item) => item.examCode === examCode)
  const total = items.length
  const mastered = items.filter((item) => item.state === 'MASTERED').length

  return (
    <PageTemplate>
      <h1 className="text-[30px] font-semibold tracking-[-0.025em]">
        Bookmarked questions
      </h1>
      <p className="text-muted-foreground mt-2.5 text-sm">
        {total} {total === 1 ? 'question' : 'questions'} saved for revision ·{' '}
        {mastered} already mastered
      </p>

      {allItems.length > 0 && examOptions.length > 1 && (
        <div className="mt-[22px]">
          <BookmarkExamFilter
            certSlug={cert}
            exams={examOptions}
            selectedCode={examCode}
            total={allItems.length}
          />
        </div>
      )}

      {allItems.length === 0 && (
        <Empty
          className="mt-7"
          description="A bookmark marks the thing the app can't infer — a question you got right for the wrong reason."
          label="Bookmarks"
          title="Nothing saved yet"
        >
          <p className="text-prose-foreground mt-2 max-w-[56ch] text-[15px] leading-[1.6]">
            Press{' '}
            <kbd className="border-border bg-muted rounded-[3px] border px-1.5 py-0.5 font-mono text-xs">
              B
            </kbd>{' '}
            or tap the bookmark glyph during a drill to save one here.
          </p>
        </Empty>
      )}
      {allItems.length > 0 && total === 0 && (
        <p className="text-muted-foreground mt-7 text-sm">
          No bookmarks from exam {examCode} yet.
        </p>
      )}
      {total > 0 && (
        <>
          <div className="mt-[22px]">
            <DrillBookmarksButton
              certSlug={cert}
              count={total}
              examCode={examCode}
            />
          </div>
          <ul className="border-border bg-card mt-[30px] overflow-hidden rounded-lg border">
            {items.map((item) => (
              <BookmarkRow key={item.questionId} item={item} />
            ))}
          </ul>
        </>
      )}
    </PageTemplate>
  )
}
