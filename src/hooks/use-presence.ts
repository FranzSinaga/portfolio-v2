import { useLayoutEffect, useRef, useState } from 'react'

/** Animation length in ms, or 0 when the visitor prefers reduced motion. */
export const motionMs = (ms: number) => (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ms)

/**
 * anime.js has no AnimatePresence: this keeps an element mounted until its exit animation ends.
 * `run(true)` animates in after mount, `run(false)` animates out; return the anime.js animation(s).
 */
export const usePresence = (open: boolean, run: (show: boolean) => PromiseLike<unknown> | void) => {
  const [mounted, setMounted] = useState(open)
  const runRef = useRef(run)
  // Keep the latest callback without re-running the effect below (declared first, so it runs first)
  useLayoutEffect(() => {
    runRef.current = run
  })

  if (open && !mounted) setMounted(true)

  useLayoutEffect(() => {
    if (!mounted) return
    if (open) {
      runRef.current(true)
      return
    }
    let cancelled = false
    Promise.resolve(runRef.current(false)).then(() => !cancelled && setMounted(false))
    return () => {
      cancelled = true
    }
  }, [open, mounted])

  return mounted
}
