import { Panel, Title } from '@/components/atoms'
import {
  MissItem,
  type MissDetail
} from '@/features/drill/server/components/molecules/MissItem'

interface MissReviewProps {
  misses: MissDetail[]
}

function MissReview({ misses }: Readonly<MissReviewProps>) {
  if (misses.length === 0) return null

  return (
    <Panel as="section" className="mt-5 px-7 py-[26px]" data-slot="miss-review">
      <Title size="lg">
        {misses.length === 1
          ? '1 question to review'
          : `${misses.length} questions to review`}
      </Title>

      {misses.map((miss) => (
        <MissItem key={miss.id} miss={miss} />
      ))}
    </Panel>
  )
}

export { MissReview }
