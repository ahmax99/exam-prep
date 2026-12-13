import { Panel } from '@/components/atoms'
import type { CertificationExam } from '@/features/catalog/server/api'
import { ExamRow } from '@/features/catalog/server/components/molecules/ExamRow'

interface ExamListProps {
  certSlug: string
  exams: CertificationExam[]
  selectedCode: string
}

const ExamList = ({
  certSlug,
  exams,
  selectedCode
}: Readonly<ExamListProps>) => (
  <Panel
    aria-label="Exams"
    as="section"
    className="overflow-hidden"
    data-slot="exam-list"
    radius="md"
  >
    {exams.map((exam, index) => (
      <ExamRow
        key={exam.code}
        certSlug={certSlug}
        exam={exam}
        isFirst={index === 0}
        selected={exam.code === selectedCode}
      />
    ))}
  </Panel>
)

export { ExamList }
