'use client'

import { type RefObject, useEffect, useRef } from 'react'

import { isTextEntryTarget } from '@/features/drill/client/lib/isTextEntryTarget'
import {
  activeBindings,
  type DrillShortcutActions,
  type DrillShortcutState,
  drillShortcuts,
  type KeyBinding
} from '@/features/drill/lib/shortcuts'

// Letters match case-insensitively; other keys by their KeyboardEvent.key.
const keyOf = (event: KeyboardEvent) =>
  event.key.length === 1 ? event.key.toUpperCase() : event.key

/**
 * Runs the active binding for each plain key press. With `scopeRef`, only
 * while focus is inside that element. Typing in a text field never triggers.
 */
export const useShortcutKeys = (
  bindings: readonly KeyBinding[],
  scopeRef?: RefObject<HTMLElement | null>
) => {
  const latest = useRef({ bindings, scopeRef })

  useEffect(() => {
    latest.current = { bindings, scopeRef }
  })

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      if (event.isComposing || event.repeat) return
      if (isTextEntryTarget(event.target)) return

      const { bindings: current, scopeRef: scope } = latest.current
      if (scope && !scope.current?.contains(document.activeElement)) return

      const key = keyOf(event)
      const binding = activeBindings(current).find((candidate) =>
        candidate.keys.includes(key)
      )
      if (!binding?.run) return

      event.preventDefault()
      binding.run(key)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])
}

/** The drill's shortcuts, bound to keys; returns the legend to show. */
export const useDrillShortcuts = (
  state: DrillShortcutState,
  actions: DrillShortcutActions,
  scopeRef: RefObject<HTMLElement | null>
) => {
  const bindings = drillShortcuts(state, actions)
  useShortcutKeys(bindings, scopeRef)
  return activeBindings(bindings)
}
