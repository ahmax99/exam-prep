import Link from 'next/link'

import { ArrowRight } from 'lucide-react'

import { Button, Empty, ListHeader, Panel, Title } from '@/components/atoms'
import { drillHref } from '@/features/drill/lib/drillHref'
import type { WeakestObjective } from '@/features/progress/server/api'
import { ObjectiveMasteryRow } from '@/features/progress/server/components/molecules/ObjectiveMasteryRow'
import { categoryColors } from '@/utils/categoryColor'

interface WeakestObjectivesPanelProps {
  certSlug: string
  objectives: WeakestObjective[]
  hasAttempts: boolean
}

function WeakestObjectivesPanel({
  certSlug,
  objectives,
  hasAttempts
}: Readonly<WeakestObjectivesPanelProps>) {
  const colors = categoryColors(objectives.map((objective) => objective.topic))

  return (
    <section
      aria-label="Weakest objectives"
      className="mt-[52px]"
      data-slot="weakest-objectives-panel"
    >
      <Title size="xl">Weakest objectives</Title>

      {!hasAttempts || objectives.length === 0 ? (
        <div className="mt-3.5">
          <Empty
            description="Answer some questions and the objectives you keep missing will rank here, weakest first."
            label="Topic mastery"
            title="Nothing ranked yet"
          >
            <Button
              className="mt-5"
              nativeButton={false}
              render={
                <Link
                  href={drillHref(certSlug, {
                    scopeKind: 'CERT',
                    scopeValue: certSlug
                  })}
                />
              }
              variant="outline-brand"
            >
              Start drilling
              <ArrowRight />
            </Button>
          </Empty>
        </div>
      ) : (
        <Panel className="mt-3.5 overflow-hidden">
          <ListHeader className="hidden h-10 items-center gap-[18px] px-[22px] sm:flex">
            <span className="w-2" />
            <span className="w-14">Obj</span>
            <span className="flex-1">Topic</span>
            <span className="w-28">Mastery</span>
            <span className="w-12 text-right">Mastered</span>
          </ListHeader>

          {objectives.map((objective, index) => (
            <ObjectiveMasteryRow
              key={objective.objective}
              certSlug={certSlug}
              color={colors.get(objective.topic) ?? 'var(--category-1)'}
              isFirst={index === 0}
              objective={objective}
            />
          ))}
        </Panel>
      )}
    </section>
  )
}

export { WeakestObjectivesPanel }
