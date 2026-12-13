import type { MasteryState } from '@/lib/prisma'

import { masteryChipVariants } from './MasteryChip.variants'

interface MasteryChipProps {
  // Null when the question has never been answered.
  state: MasteryState | null
}

function MasteryChip({ state }: Readonly<MasteryChipProps>) {
  return (
    <span
      className={masteryChipVariants({ state: state ?? 'unseen' })}
      data-slot="mastery-chip"
    >
      {state ?? 'unseen'}
    </span>
  )
}

export { MasteryChip }
