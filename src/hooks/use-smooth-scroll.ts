import { RefObject, useEffect, useRef } from 'react'
import Lenis from 'lenis'

/**
 * Smooth (eased) wheel scrolling via Lenis.
 * Desktop (lg+): inside the content panel, which is the only scroll container there.
 * Below lg: the page itself. Touch scrolling stays native; reduced motion turns it off (Lenis default).
 */
export const useSmoothScroll = (panelRef: RefObject<HTMLElement | null>, ready: boolean) => {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (!ready) return
    const desktop = window.matchMedia('(min-width: 1024px)')
    const setup = () => {
      lenisRef.current?.destroy()
      const panel = panelRef.current
      lenisRef.current = new Lenis({
        ...(desktop.matches && panel ? { wrapper: panel, content: panel } : {}),
        autoRaf: true,
        anchors: true, // in-page #links glide too
        allowNestedScroll: true, // command palette list, code blocks keep their own scroll
        naiveDimensions: true, // measure live, so content that loads later is always reachable
        lerp: 0.12
      })
    }
    setup()
    desktop.addEventListener('change', setup)
    return () => {
      desktop.removeEventListener('change', setup)
      lenisRef.current?.destroy()
      lenisRef.current = null
    }
  }, [ready])

  return lenisRef
}
