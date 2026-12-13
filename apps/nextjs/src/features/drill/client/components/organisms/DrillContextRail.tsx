'use client'

import { MicroLabel } from '@/components/atoms'

import type { Shortcut } from '../../../lib/shortcuts'
import { SideRail } from '../atoms/SideRail'
import { DrillProgressDetail } from '../molecules/DrillProgressDetail'
import { ShortcutsList } from '../molecules/ShortcutsList'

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
