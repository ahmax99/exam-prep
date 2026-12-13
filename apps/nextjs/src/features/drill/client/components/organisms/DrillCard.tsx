'use client'

import { useRouter } from 'next/navigation'
import { useRef, useState } from 'react'

import { Panel } from '@/components/atoms'
import { QuestionPrompt } from '@/features/drill/client/components/atoms/QuestionPrompt'
import {
  TextActionButton,
  TextActionLink
} from '@/features/drill/client/components/atoms/TextAction'
import { DrillActionBar } from '@/features/drill/client/components/molecules/DrillActionBar'
import { DrillProgressCompact } from '@/features/drill/client/components/molecules/DrillProgressCompact'
import { DrillSubmitError } from '@/features/drill/client/components/molecules/DrillSubmitError'
import { QuestionMeta } from '@/features/drill/client/components/molecules/QuestionMeta'
import { SelfGradePanel } from '@/features/drill/client/components/molecules/SelfGradePanel'
import { useCardFocus } from '@/features/drill/client/hooks/useCardFocus'
import type { QuestionState } from '@/features/drill/client/hooks/useDrillAnswers'
import { useDrillState } from '@/features/drill/client/hooks/useDrillState'
import { useDrillShortcuts } from '@/features/drill/client/hooks/useShortcutKeys'
import { finishRun } from '@/features/drill/client/lib/finishRun'
import { buildLiveAnnouncement } from '@/features/drill/client/lib/verdictAnnouncement'
import {
  canSubmitAnswer,
  nextSelection,
  toAnswerResponse
} from '@/features/drill/lib/answerInput'
import { usePendingAction } from '@/hooks/usePendingAction'
import type { QuestionType } from '@/lib/prisma'

import { DrillAnswerArea } from './DrillAnswerArea'
import { DrillContextRail } from './DrillContextRail'
import { ShortcutsHelp } from './ShortcutsHelp'
import { SkippedPanel } from './SkippedPanel'

interface DrillQuestion {
  id: string
  objective: string
  topic: string
  type: QuestionType
  prompt: string
  options: { letter: string; text: string }[]
  timesSeen: number
  isBookmarked: boolean
}

interface DrillCardProps {
  runId: string
  certSlug: string
  questions: DrillQuestion[]
  startIndex: number
  frontier: number
  initialAnswers: Record<string, QuestionState>
}

function DrillCard({
  runId,
  certSlug,
  questions,
  startIndex,
  frontier,
  initialAnswers
}: Readonly<DrillCardProps>) {
  const router = useRouter()
  const bookmarkToggleRef = useRef<HTMLButtonElement>(null)
  const containerRef = useRef<HTMLElement>(null)
  const [isHelpOpen, setIsHelpOpen] = useState(false)
  const [isSkippedOpen, setIsSkippedOpen] = useState(false)
  const finishing = usePendingAction()

  // Ending is a POST so that merely opening a summary never closes a run.
  const endRun = () =>
    finishing.run(() => finishRun(runId), {
      onSuccess: () => {
        router.refresh()
        router.push(`/${certSlug}/drill/${runId}/summary`)
      },
      staysPendingOnSuccess: true
    })

  const {
    answers,
    cursor,
    submissions,
    question,
    questionState,
    isAnswered,
    isBlocked,
    isSelfGrading,
    canGoPrevious,
    activeOptionLetters,
    skippedEntries
  } = useDrillState({
    runId,
    questions,
    startIndex,
    frontier,
    initialAnswers,
    onFinish: endRun
  })

  const { currentIndex } = cursor
  const { selectedLetters, fillInValue, verdict, selfGradeOutcome } =
    questionState

  useCardFocus({ containerRef, question, verdict, selfGradeOutcome })

  const toggle = (letter: string) => {
    if (verdict !== null || !question) return
    answers.patchQuestionState(question.id, {
      selectedLetters: nextSelection(question.type, selectedLetters, letter)
    })
  }

  const canSubmit = question
    ? canSubmitAnswer(question.type, selectedLetters, fillInValue)
    : false

  const submit = () => {
    if (!question || !canSubmit) return
    submissions.runSubmitAnswer(
      question.id,
      toAnswerResponse(question.type, selectedLetters, fillInValue)
    )
  }

  const submitSelfGrade = (hadIt: boolean) => {
    if (!question || !isBlocked) return
    submissions.runSelfGrade(question.id, hadIt, fillInValue)
  }

  const jumpTo = (index: number) => {
    if (isBlocked) return
    setIsSkippedOpen(false)
    cursor.jumpTo(index)
  }

  const shortcuts = useDrillShortcuts(
    {
      optionLetters: activeOptionLetters,
      isAnswered,
      isBlocked,
      canGoPrevious,
      hasSkipped: skippedEntries.length > 0
    },
    {
      toggleOption: toggle,
      submit,
      goNext: cursor.goNext,
      goPrevious: cursor.goPrevious,
      openSkippedList: () => setIsSkippedOpen(true),
      // Through the toggle itself, so its optimistic state stays in sync.
      bookmark: () => bookmarkToggleRef.current?.click(),
      selfGrade: submitSelfGrade,
      openHelp: () => setIsHelpOpen(true)
    },
    containerRef
  )

  if (!question) return null

  const progressPercent = Math.round(
    ((currentIndex + 1) / questions.length) * 100
  )

  return (
    <Panel
      ref={containerRef}
      as="article"
      className="mx-auto w-full max-w-[1072px] p-4 pb-24 md:p-10 md:pb-10 xl:grid xl:grid-cols-[minmax(0,1fr)_240px] xl:items-start xl:gap-12"
      data-slot="drill-card"
      focusable
    >
      <div className="min-w-0">
        <h1 className="sr-only">
          Question {currentIndex + 1} of {questions.length}, objective{' '}
          {question.objective}
        </h1>

        <header className="mb-7 flex items-center justify-between gap-3.5 xl:justify-end">
          <DrillProgressCompact
            percent={progressPercent}
            position={currentIndex + 1}
            questionCount={questions.length}
          />
          <SkippedPanel
            currentIndex={currentIndex}
            entries={skippedEntries}
            isDisabled={isBlocked}
            isOpen={isSkippedOpen}
            questionCount={questions.length}
            onJump={jumpTo}
            onOpenChange={setIsSkippedOpen}
          />
          <ShortcutsHelp
            isOpen={isHelpOpen}
            shortcuts={shortcuts}
            onOpenChange={setIsHelpOpen}
          />
          {/* Exit keeps the run open to resume; End run closes it. */}
          <TextActionButton disabled={finishing.isPending} onClick={endRun}>
            End run
          </TextActionButton>
          <TextActionLink href={`/${certSlug}`}>Exit</TextActionLink>
        </header>

        <div className="animate-om-enter" key={question.id}>
          <QuestionMeta
            initialBookmarked={question.isBookmarked}
            objective={question.objective}
            questionId={question.id}
            timesSeen={question.timesSeen}
            toggleRef={bookmarkToggleRef}
            topic={question.topic}
            type={question.type}
          />

          <QuestionPrompt text={question.prompt} />

          <DrillAnswerArea
            fillInValue={fillInValue}
            isAnswered={isAnswered}
            options={question.options}
            questionId={question.id}
            selectedLetters={selectedLetters}
            type={question.type}
            verdict={verdict}
            onFillInChange={(value) =>
              answers.patchQuestionState(question.id, { fillInValue: value })
            }
            onSubmit={submit}
            onToggle={toggle}
          />

          <p aria-live="polite" className="sr-only" role="status">
            {buildLiveAnnouncement({
              question,
              verdict,
              selfGradeOutcome,
              selectedLetters,
              hasNavigated: cursor.hasNavigated,
              position: `Question ${currentIndex + 1} of ${questions.length}.`
            })}
          </p>

          {isSelfGrading && (
            <SelfGradePanel
              isSubmitting={submissions.isSelfGradeSubmitting}
              outcome={selfGradeOutcome}
              onHadIt={() => submitSelfGrade(true)}
              onMissedIt={() => submitSelfGrade(false)}
            />
          )}

          {submissions.failedSubmit?.questionId === question.id && (
            <DrillSubmitError
              isRetrying={
                submissions.isSubmitting || submissions.isSelfGradeSubmitting
              }
              kind={submissions.failedSubmit.kind}
              onRetry={submissions.retryFailedSubmit}
            />
          )}
        </div>

        <DrillActionBar
          canSubmit={canSubmit}
          isBlocked={isBlocked}
          isSubmitting={submissions.isSubmitting}
          mode={isAnswered ? 'next' : 'answer'}
          onNext={cursor.goNext}
          onPrevious={canGoPrevious ? cursor.goPrevious : undefined}
          onSkip={cursor.goNext}
          onSubmit={submit}
        />
      </div>

      <DrillContextRail
        percent={progressPercent}
        position={currentIndex + 1}
        questionCount={questions.length}
        shortcuts={shortcuts}
      />
    </Panel>
  )
}

export { DrillCard }
