import { ChipLink, ListRow } from '@/components/atoms'
import type { CertificationExam } from '@/features/catalog/server/api'
import { ExamLink } from '@/features/catalog/server/components/atoms/ExamLink'
import { drillHref } from '@/features/drill/lib/drillHref'

interface ExamRowProps {
  certSlug: string
  exam: CertificationExam
  selected: boolean
  isFirst: boolean
}

// One exam: select it to see its topics, or drill it straight away.
function ExamRow({
  certSlug,
  exam,
  selected,
  isFirst
}: Readonly<ExamRowProps>) {
  return (
    <ListRow
      active={selected}
      className="flex min-h-[60px] flex-wrap items-center gap-x-[18px] gap-y-2 px-[22px] py-2"
      data-slot="exam-row"
      separator={isFirst ? 'none' : 'top'}
    >
      <ExamLink
        code={exam.code}
        href={`/${certSlug}?exam=${exam.code}`}
        questionCount={exam.questionCount}
        selected={selected}
        title={exam.title}
      />
      {exam.questionCount > 0 && (
        <ChipLink
          aria-label={`Drill exam ${exam.code}`}
          href={drillHref(certSlug, {
            scopeKind: 'EXAM',
            scopeValue: exam.code
          })}
          size="sm"
          tone={selected ? 'emphasis' : 'idle'}
        >
          Drill
        </ChipLink>
      )}
    </ListRow>
  )
}

export { ExamRow }
