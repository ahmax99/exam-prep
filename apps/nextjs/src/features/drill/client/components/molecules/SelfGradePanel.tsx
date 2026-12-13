'use client'

import { Button, ShortcutHint, Text, Title } from '@/components/atoms'
import { Callout } from '@/features/drill/client/components/atoms/Callout'

interface SelfGradePanelProps {
  outcome: 'had-it' | 'missed-it' | null
  isSubmitting: boolean
  onHadIt: () => void
  onMissedIt: () => void
}

const outcomeMessages: Record<'had-it' | 'missed-it', string> = {
  'had-it': 'Recorded: had it',
  'missed-it': 'Recorded: missed it'
}

function SelfGradePanel({
  outcome,
  isSubmitting,
  onHadIt,
  onMissedIt
}: Readonly<SelfGradePanelProps>) {
  if (outcome !== null) {
    return (
      <Text className="mt-6" size="sm" tone="muted">
        {outcomeMessages[outcome]}
      </Text>
    )
  }

  return (
    <Callout className="animate-om-reveal mt-[26px] px-[22px] py-5">
      <Title as="p" size="md">
        Did you have it?
      </Title>
      <Text className="mt-1.5 max-w-[60ch]" size="sm" tone="prose">
        This is recorded to your mastery tracking for this question and
        can&apos;t be changed afterwards.
      </Text>
      <div className="mt-[18px] flex items-center gap-3.5">
        <Button
          className="flex-1"
          disabled={isSubmitting}
          size="lg"
          variant="outline"
          onClick={onMissedIt}
        >
          I missed it
          <ShortcutHint keyLabel="N" muted />
        </Button>
        <Button
          className="flex-1"
          disabled={isSubmitting}
          size="lg"
          variant="outline"
          onClick={onHadIt}
        >
          I had it
          <ShortcutHint keyLabel="Y" muted />
        </Button>
      </div>
    </Callout>
  )
}

export { SelfGradePanel }
