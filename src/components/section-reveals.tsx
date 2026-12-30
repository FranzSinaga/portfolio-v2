'use client'
import { useRef } from 'react'
import { animate, createTimeline, stagger, utils } from 'animejs'

import { useReveal } from '@/hooks'

// Stack grid: the icon boxes flip up in a diagonal wave across the grid, each label sliding in beside its icon
export const StackReveal = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null)

  useReveal(ref, el => {
    const icons = el.querySelectorAll('li > span:first-child')
    const labels = el.querySelectorAll('li > span:last-child')
    const columns = getComputedStyle(el.querySelector('ul')!).gridTemplateColumns.split(' ').length
    const wave = stagger(70, { grid: [columns, Math.ceil(icons.length / columns)], from: 'first' })
    return createTimeline({ autoplay: false })
      .add(icons, { scale: [0, 1], rotate: [-45, 0], duration: 800, delay: wave, ease: 'outBack' }, 0)
      .add(labels, { opacity: [0, 1], translateX: [-10, 0], duration: 600, delay: wave, ease: 'outQuart' }, 0)
  })

  return <div ref={ref}>{children}</div>
}

// GitHub calendar: the squares ripple out from today, backwards through the year.
// The calendar first draws pulsing placeholders while it fetches, so this waits for the real squares.
export const ActivityReveal = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null)

  useReveal(ref, el => {
    // Hidden until it plays, so the finished calendar doesn't show before the ripple
    el.style.opacity = '0'
    const ripple = () => {
      const cells = [...el.querySelectorAll<SVGRectElement>('.react-activity-calendar__calendar rect')]
      if (!cells.length || el.querySelector('rect[style*="loading-animation"]')) return false
      // Delay by on-screen distance from today's square: the first week is partial, so index order isn't a grid
      const boxes = cells.map(c => c.getBoundingClientRect())
      const today = boxes[boxes.length - 1]
      const square = boxes[0].height
      utils.set(cells, { opacity: 0, scale: 0 })
      animate(cells, {
        opacity: 1,
        scale: 1,
        duration: 500,
        ease: 'outBack',
        delay: (_: unknown, i = 0) => (Math.hypot(boxes[i].x - today.x, boxes[i].y - today.y) / square) * 11
      })
      return true
    }
    const play = () => {
      el.style.opacity = ''
      if (ripple()) return
      const mo = new MutationObserver(() => ripple() && mo.disconnect())
      mo.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] })
    }
    return { play }
  })

  return (
    <div ref={ref} className='activity-reveal'>
      {children}
    </div>
  )
}
