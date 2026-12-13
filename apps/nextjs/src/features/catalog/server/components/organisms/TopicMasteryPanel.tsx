import { Empty, ListHeader, Panel, Title } from '@/components/atoms'
import { TopicMasteryRow } from '@/features/catalog/server/components/molecules/TopicMasteryRow'
import type { TopicMastery } from '@/features/progress/server/api'
import { categoryColors } from '@/utils/categoryColor'

interface TopicMasteryPanelProps {
  certSlug: string
  topics: TopicMastery[]
}

const TopicMasteryPanel = ({
  certSlug,
  topics
}: Readonly<TopicMasteryPanelProps>) => {
  const colors = categoryColors(topics.map((topic) => topic.topic))

  return (
    <section
      aria-label="Topics"
      className="mt-14"
      data-slot="topic-mastery-panel"
    >
      <Title size="xl">Topics</Title>

      {topics.length === 0 ? (
        <Empty
          className="mt-3.5"
          description="Topics appear here once an exam's question bank is seeded. Each row tracks how much of that topic you have mastered."
          label="Topic mastery"
          title="No topics for this exam yet"
        />
      ) : (
        <Panel className="mt-3.5 overflow-hidden" radius="md">
          <ListHeader className="hidden h-10 items-center gap-5 px-[22px] sm:flex">
            <span className="w-2" />
            <span className="flex-1">Topic</span>
            <span className="w-44">Mastery</span>
            <span className="w-[62px] text-right">Count</span>
          </ListHeader>

          {topics.map((topic, index) => (
            <TopicMasteryRow
              key={topic.topic}
              certSlug={certSlug}
              color={colors.get(topic.topic) ?? 'var(--category-1)'}
              isFirst={index === 0}
              topic={topic}
            />
          ))}
        </Panel>
      )}
    </section>
  )
}

export { TopicMasteryPanel }
