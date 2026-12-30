import { useLayoutEffect, type RefObject } from 'react'

/**
 * Plays an entrance once, the first time `ref` is on screen (this also waits out the intro, since the page is hidden until then).
 * `setup` runs on mount, before the first paint, and returns a paused animation (`autoplay: false`).
 * Its `[from, to]` values put the element in its start state right away.
 * With reduced motion nothing is hidden or played.
 */
export const useReveal = <T extends Element>(ref: RefObject<T | null>, setup: (el: T) => { play: () => unknown; init?: () => unknown }) => {
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const entrance = setup(el)
    // `add` only renders a timeline's first step: this puts every later one in its start state too
    entrance.init?.()
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        entrance.play()
      },
      { rootMargin: '0px 0px -12% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
}
