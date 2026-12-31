'use client'
import { useEffect, useRef } from 'react'
import { createTimeline, stagger, steps } from 'animejs'

export interface IntroProps {
  /** Called when the site should mount underneath (just before the intro lifts away) */
  onReveal: () => void
  /** Called when the intro has fully left the screen */
  onDone: () => void
}

/**
 * First-visit intro, one sequence (~2s):
 * the accent underscore blinks like a cursor, "franz" rises in, the underscore
 * stretches into a line across the screen, then the whole panel lifts to reveal the site.
 */
export const Intro = ({ onReveal, onDone }: IntroProps) => {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current!
    const tl = createTimeline({ onComplete: onDone })
      .add(el.querySelector('.intro-cursor')!, {
        opacity: [
          { to: 0, duration: 140 },
          { to: 1, duration: 140 },
          { to: 0, duration: 140 },
          { to: 1, duration: 140 }
        ],
        ease: steps(1)
      })
      .add(el.querySelectorAll('.intro-letter'), { opacity: [0, 1], translateY: ['0.35em', '0em'], duration: 450, delay: stagger(55), ease: 'outCubic' }, '-=80')
      .add(el.querySelector('.intro-cursor')!, { width: ['0.5em', '200vw'], duration: 650, ease: 'inOutQuart' }, '+=120')
      .call(onReveal, '-=120')
      .add(el, { translateY: ['0%', '-100%'], duration: 600, ease: 'inOutQuart' }, '-=120')
    return () => {
      tl.revert()
    }
    // One run per mount
  }, [])

  return (
    <div ref={root} role='status' className='bg-background fixed inset-0 z-[100] flex items-center justify-center overflow-hidden'>
      <span className='sr-only'>Loading Franz Sinaga&apos;s portfolio</span>
      <div aria-hidden className='text-foreground relative text-[clamp(4rem,14vw,9rem)] leading-none font-extrabold tracking-tight'>
        {/* The underscore: a cursor that becomes the line; absolute so its growth never pushes the letters */}
        <span className='intro-cursor bg-signal absolute bottom-[0.06em] left-0 h-[0.09em] w-[0.5em]' />
        <span className='inline-block w-[0.56em]' />
        {'franz'.split('').map((l, i) => (
          <span key={i} className='intro-letter inline-block' style={{ opacity: 0 }}>
            {l}
          </span>
        ))}
      </div>
    </div>
  )
}
