'use client'
import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

// Set while <TopProgress /> is mounted
let start: ((href: string) => void) | null = null

// For navigations started from code (router.push). Link clicks are picked up automatically.
export const startProgress = (href: string) => start?.(href)

/**
 * Coral bar at the top of the screen during client-side navigation: jumps to 30% when a link is clicked,
 * creeps towards 90% while the page loads, and completes when the pathname changes.
 */
export const TopProgress = () => {
  const pathname = usePathname()
  const barRef = useRef<HTMLDivElement>(null)
  const done = useRef<() => void>(() => {})

  useEffect(() => {
    const bar = barRef.current!
    let timers: number[] = []
    let active = false
    const later = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms))
    const set = (width: number, opacity = 1) => {
      bar.style.width = `${width}%`
      bar.style.opacity = String(opacity)
    }
    const reset = () => {
      timers.forEach(clearTimeout)
      timers = []
    }

    done.current = () => {
      if (!active) return
      active = false
      reset()
      set(100)
      later(250, () => set(100, 0))
      later(600, () => {
        bar.style.transition = 'none'
        set(0, 0)
      })
    }

    start = href => {
      const url = new URL(href, location.href)
      // Other sites, and links to the page you're on (including #anchors), don't navigate
      if (active || url.origin !== location.origin || url.pathname === location.pathname) return
      active = true
      reset()
      bar.style.transition = 'none'
      set(0)
      void bar.offsetWidth // restart from 0 before animating
      bar.style.transition = ''
      set(30)
      later(400, () => set(60))
      later(1200, () => set(80))
      later(2400, () => set(90))
      later(10000, () => done.current()) // never stay stuck if a navigation fails
    }

    // Capture phase: runs before next/link's handler, which calls preventDefault
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest('a')
      if (!a || !a.href || (a.target && a.target !== '_self') || a.hasAttribute('download')) return
      start?.(a.href)
    }
    document.addEventListener('click', onClick, true)
    return () => {
      document.removeEventListener('click', onClick, true)
      reset()
      start = null
    }
  }, [])

  useEffect(() => done.current(), [pathname])

  return (
    <div
      ref={barRef}
      aria-hidden
      className='bg-signal pointer-events-none fixed top-0 left-0 z-100 h-0.5 rounded-r-full transition-[width,opacity] duration-300 ease-out motion-reduce:transition-none'
      style={{ width: 0, opacity: 0 }}
    />
  )
}
