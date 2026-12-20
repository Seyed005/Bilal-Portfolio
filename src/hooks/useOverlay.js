import { useEffect, useRef } from 'react'

let locks = 0
let previousOverflow = ''
const overlayStack = []
const focusable = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function acquireScrollLock() {
  if (locks++ === 0) {
    previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.dispatchEvent(new CustomEvent('portfolio:overlay', { detail: { open: true } }))
  }
  return () => {
    locks = Math.max(0, locks - 1)
    if (locks === 0) {
      document.body.style.overflow = previousOverflow
      window.dispatchEvent(new CustomEvent('portfolio:overlay', { detail: { open: false } }))
    }
  }
}

export function useOverlay(open, dialogRef, onClose, initialFocusRef) {
  const closeRef = useRef(onClose)
  closeRef.current = onClose
  useEffect(() => {
    if (!open || !dialogRef.current) return undefined
    const dialog = dialogRef.current
    const token = Symbol('overlay')
    overlayStack.push(token)
    const previouslyFocused = document.activeElement
    const release = acquireScrollLock()
    const inerted = []
    let branch = dialog
    while (branch.parentElement && branch.parentElement !== document.body) {
      const parent = branch.parentElement
      for (const sibling of parent.children) {
        const containsInitialFocus = initialFocusRef?.current && sibling.contains(initialFocusRef.current)
        if (sibling !== branch && !containsInitialFocus && !inerted.some(([node]) => node === sibling)) {
          inerted.push([sibling, sibling.inert])
          sibling.inert = true
        }
      }
      branch = parent
    }
    const focusables = () => [...dialog.querySelectorAll(focusable)].filter((node) => node.getAttribute('aria-hidden') !== 'true')
    const target = initialFocusRef?.current ?? focusables()[0] ?? dialog
    requestAnimationFrame(() => target.focus())
    const keydown = (event) => {
      if (overlayStack.at(-1) !== token) return
      if (event.key === 'Escape') { event.preventDefault(); closeRef.current(); return }
      if (event.key !== 'Tab') return
      const items = focusables()
      if (!items.length) { event.preventDefault(); dialog.focus(); return }
      const first = items[0], last = items.at(-1)
      if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) { event.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', keydown, true)
    return () => {
      document.removeEventListener('keydown', keydown, true)
      const stackIndex = overlayStack.lastIndexOf(token)
      if (stackIndex !== -1) overlayStack.splice(stackIndex, 1)
      for (const [node, wasInert] of inerted.reverse()) node.inert = wasInert
      release()
      if (previouslyFocused?.isConnected && !previouslyFocused.inert) requestAnimationFrame(() => previouslyFocused.focus())
    }
  }, [open, dialogRef, initialFocusRef])
}
