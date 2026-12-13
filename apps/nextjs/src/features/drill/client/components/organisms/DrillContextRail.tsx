'use client'

import { MicroLabel } from '@/components/atoms'
import { SideRail } from '@/features/drill/client/components/atoms/SideRail'
import { DrillProgressDetail } from '@/features/drill/client/components/molecules/DrillProgressDetail'
import { ShortcutsList } from '@/features/drill/client/components/molecules/ShortcutsList'
import type { Shortcut } from '@/features/drill/lib/shortcuts'

interface DrillContextRailProps {
  position: number
  questionCount: number
  percent: number
  shortcuts: Shortcut[]
}

function DrillContextRail({
  position,
  questionCount,
  percent,
  shortcuts
}: Readonly<DrillContextRailProps>) {
  return (
    <SideRail className="hidden pl-8 xl:block">
      <DrillProgressDetail
        percent={percent}
        position={position}
        questionCount={questionCount}
      />

      <div className="mt-9">
        <MicroLabel>Shortcuts</MicroLabel>
        <div className="mt-3">
          <ShortcutsList shortcuts={shortcuts} />
        </div>
      </div>
    </SideRail>
  )
}

export { DrillContextRail }
