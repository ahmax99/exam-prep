'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useRef, useState } from 'react'

import { PromptMarkdown } from '@/features/drill/client/components/atoms/PromptMarkdown'
import { DrillActionBar } from '@/features/drill/client/components/molecules/DrillActionBar'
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
    <article
      ref={containerRef}
      className="border-border bg-card mx-auto w-full max-w-[1072px] rounded-lg border p-4 pb-24 outline-none md:p-10 md:pb-10 xl:grid xl:grid-cols-[minmax(0,1fr)_240px] xl:items-start xl:gap-12"
      data-slot="drill-card"
      tabIndex={-1}
    >
      <div className="min-w-0">
        <h1 className="sr-only">
          Question {currentIndex + 1} of {questions.length}, objective{' '}
          {question.objective}
        </h1>

        <header className="mb-7 flex items-center justify-between gap-3.5 xl:justify-end">
          <div className="flex flex-1 items-center gap-3 xl:hidden">
            <span aria-hidden="true" className="font-mono text-[13px]">
              {currentIndex + 1} / {questions.length}
            </span>
            <span
              aria-hidden="true"
              className="bg-row-border dark:bg-secondary h-1.5 max-w-24 flex-1 overflow-hidden rounded-full"
            >
              <span
                className="bg-brand block h-full rounded-full transition-[width] duration-[320ms] ease-[var(--ease-om)]"
                style={{ width: `${progressPercent}%` }}
              />
            </span>
          </div>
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
          <button
            className="text-muted-foreground hover:text-foreground inline-flex min-h-11 items-center px-2 text-sm transition-colors disabled:opacity-50"
            disabled={finishing.isPending}
            type="button"
            onClick={endRun}
          >
            End run
          </button>
          <Link
            className="text-muted-foreground hover:text-foreground inline-flex min-h-11 items-center px-2 text-sm transition-colors"
            href={`/${certSlug}`}
          >
            Exit
          </Link>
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

          <p className="mt-[26px] mb-8 max-w-[60ch] text-[22px] leading-[1.24] font-medium tracking-[-0.025em] text-pretty md:text-[29px]">
            <PromptMarkdown text={question.prompt} />
          </p>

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
        currentIndex={currentIndex}
        progressPercent={progressPercent}
        questionCount={questions.length}
        shortcuts={shortcuts}
      />
    </article>
  )
}

export { DrillCard }
