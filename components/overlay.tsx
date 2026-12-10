"use client"

import { useEffect, useRef, useState } from "react"

// Shared behaviour for the site's overlays (event and policy dialogs, the
// gallery lightbox). Animation is CSS only: see .overlay-enter/.dialog-enter
// and their -exit pairs in app/globals.css.

/** How long the exit animations run (--duration-quick in globals.css). */
const OVERLAY_EXIT_MS = 150

/**
 * Keeps the last non-null `value` rendered for `exitMs` after it becomes null,
 * with `exiting` set, so the overlay can play its exit animation before it
 * unmounts.
 */
export function usePresence<T>(value: T | null, exitMs = OVERLAY_EXIT_MS) {
  const [item, setItem] = useState<T | null>(value)
  if (value !== null && value !== item) setItem(value)

  useEffect(() => {
    if (value !== null) return
    const timer = setTimeout(() => setItem(null), exitMs)
    return () => clearTimeout(timer)
  }, [value, exitMs])

  return { item: value ?? item, exiting: value === null && item !== null }
}

/**
 * Dialog behaviour: Escape closes, focus moves in and stays in, the page
 * behind does not scroll, and focus returns to where it was on close.
 * `onKey` gets every other keydown (the lightbox uses it for arrow keys).
 */
export function useDialog(onClose: () => void, onKey?: (event: KeyboardEvent) => void) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const handlers = useRef({ onClose, onKey })

  useEffect(() => {
    handlers.current = { onClose, onKey }
  }, [onClose, onKey])

  useEffect(() => {
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        handlers.current.onClose()
        return
      }
      if (e.key !== "Tab") {
        handlers.current.onKey?.(e)
        return
      }
      if (!dialogRef.current) return
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), iframe, input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus()
    }
  }, [])

  return { dialogRef, closeRef }
}

/** Sets or removes one query parameter without a navigation. */
export function setQueryParam(name: string, value: string | null) {
  const url = new URL(window.location.href)
  if (value === null) url.searchParams.delete(name)
  else url.searchParams.set(name, value)
  window.history.pushState(null, "", url.toString())
}
