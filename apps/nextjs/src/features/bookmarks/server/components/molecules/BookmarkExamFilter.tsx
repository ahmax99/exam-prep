import { ChipLink, Numeric } from '@/components/atoms'

interface BookmarkExamFilterOption {
  code: string
  count: number
}

interface BookmarkExamFilterProps {
  certSlug: string
  total: number
  exams: BookmarkExamFilterOption[]
  selectedCode: string | undefined
}

interface FilterLinkProps {
  href: string
  label: string
  count: number
  selected: boolean
}

const FilterLink = ({
  href,
  label,
  count,
  selected
}: Readonly<FilterLinkProps>) => (
  <ChipLink
    aria-current={selected ? 'true' : undefined}
    href={href}
    scroll={false}
    tone={selected ? 'selected' : 'idle'}
  >
    {label}
    <Numeric size="10px" tight>
      {count}
    </Numeric>
  </ChipLink>
)

const BookmarkExamFilter = ({
  certSlug,
  total,
  exams,
  selectedCode
}: Readonly<BookmarkExamFilterProps>) => (
  <nav
    aria-label="Filter bookmarks by exam"
    className="flex flex-wrap gap-2"
    data-slot="bookmark-exam-filter"
  >
    <FilterLink
      count={total}
      href={`/${certSlug}/bookmarks`}
      label="All exams"
      selected={selectedCode === undefined}
    />
    {exams.map((exam) => (
      <FilterLink
        count={exam.count}
        href={`/${certSlug}/bookmarks?exam=${encodeURIComponent(exam.code)}`}
        key={exam.code}
        label={`Exam ${exam.code}`}
        selected={exam.code === selectedCode}
      />
    ))}
  </nav>
)

export { BookmarkExamFilter }
