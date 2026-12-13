export interface Shortcut {
  combo: string
  description: string
}

/**
 * One keyboard shortcut: the keys it answers to (an uppercase letter, or a
 * KeyboardEvent.key such as 'Enter'), its legend entry, and what it does.
 * `run: null` turns it off and hides it from the legend.
 */
export interface KeyBinding extends Shortcut {
  keys: readonly string[]
  run: ((key: string) => void) | null
}

// Earlier bindings win a shared key: an option lettered B shadows Bookmark.
// A binding left with no keys, or no `run`, is dropped.
export const activeBindings = (bindings: readonly KeyBinding[]) => {
  const claimed = new Set<string>()
  return bindings.flatMap((binding) => {
    if (!binding.run) return []
    const keys = binding.keys.filter((key) => !claimed.has(key))
    for (const key of keys) claimed.add(key)
    return keys.length > 0 ? [{ ...binding, keys }] : []
  })
}

export interface DrillShortcutState {
  optionLetters: string[]
  isAnswered: boolean
  // Waiting for a self-grade: only Y, N, Bookmark and help respond.
  isBlocked: boolean
  canGoPrevious: boolean
  hasSkipped: boolean
}

export interface DrillShortcutActions {
  toggleOption: (letter: string) => void
  submit: () => void
  goNext: () => void
  goPrevious: () => void
  openSkippedList: () => void
  bookmark: () => void
  selfGrade: (hadIt: boolean) => void
  openHelp: () => void
}

export const drillShortcuts = (
  state: DrillShortcutState,
  actions: DrillShortcutActions
): KeyBinding[] => {
  const unlessBlocked = (run: () => void) => (state.isBlocked ? null : run)
  const whileBlocked = (run: () => void) => (state.isBlocked ? run : null)

  return [
    {
      keys: state.optionLetters,
      combo: 'A–Z',
      description: 'Select an option',
      run: actions.toggleOption
    },
    {
      keys: ['Enter'],
      combo: '↵',
      description: state.isAnswered ? 'Next question' : 'Submit',
      run: unlessBlocked(state.isAnswered ? actions.goNext : actions.submit)
    },
    {
      keys: ['Backspace'],
      combo: '⌫',
      description: 'Previous question',
      run: state.canGoPrevious ? actions.goPrevious : null
    },
    {
      keys: ['S'],
      combo: 'S',
      description: 'Skip',
      run: unlessBlocked(actions.goNext)
    },
    {
      keys: ['L'],
      combo: 'L',
      description: 'Skipped questions',
      run: state.hasSkipped ? unlessBlocked(actions.openSkippedList) : null
    },
    {
      keys: ['B'],
      combo: 'B',
      description: 'Bookmark',
      run: actions.bookmark
    },
    {
      keys: ['Y'],
      combo: 'Y',
      description: 'Had it',
      run: whileBlocked(() => actions.selfGrade(true))
    },
    {
      keys: ['N'],
      combo: 'N',
      description: 'Missed it',
      run: whileBlocked(() => actions.selfGrade(false))
    },
    {
      keys: ['?'],
      combo: '?',
      description: 'This legend',
      run: actions.openHelp
    }
  ]
}
