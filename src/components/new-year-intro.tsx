'use client'
import { useEffect, useRef } from 'react'
import { createTimeline, stagger, steps } from 'animejs'
import { cn } from '@/lib'
import type { IntroProps } from './intro'

export const FIREWORK_COLORS = ['text-signal', 'text-[#EE7B5F]', 'text-[#3B9BE0] dark:text-[#8FD3FF]']
const BURSTS = [
  { left: '22%', top: '28%' },
  { left: '78%', top: '24%' },
  { left: '64%', top: '78%' },
  { left: '30%', top: '76%' }
]

/**
 * New Year mode intro (~4s), in place of the usual one:
 * the underscore blinks, the old year rises in and rolls over to the new one, fireworks go off
 * around "Happy New Year", then the underscore stretches and the panel lifts as in the usual intro.
 */
export const NewYearIntro = ({ onReveal, onDone }: IntroProps) => {
  const root = useRef<HTMLDivElement>(null)

  const year = new Date().getFullYear()
  const before = String(year - 1)

  useEffect(() => {
    const el = root.current!
    const cursor = el.querySelector('.intro-cursor')!
    const tl = createTimeline({ onComplete: onDone })
      .add(cursor, {
        opacity: [
          { to: 0, duration: 140 },
          { to: 1, duration: 140 },
          { to: 0, duration: 140 },
          { to: 1, duration: 140 }
        ],
        ease: steps(1)
      })
      .add(el.querySelectorAll('.intro-letter'), { opacity: [0, 1], translateY: ['0.35em', '0em'], duration: 450, delay: stagger(55), ease: 'outCubic' }, '-=80')
      .add(el.querySelectorAll('.intro-roll'), { translateY: ['0%', '-50%'], duration: 600, ease: 'inOutQuart' }, '+=200')
      .add(el.querySelector('.intro-wish')!, { opacity: [0, 1], translateY: ['0.6em', '0em'], duration: 500, ease: 'outCubic' }, '-=150')
      // Each burst grows from a point (scale 0 also hides it until its turn) and fades
      .add(
        el.querySelectorAll('.intro-burst'),
        { scale: { from: 0, to: 1, ease: 'outExpo' }, opacity: { from: 1, to: 0, ease: 'inQuad' }, duration: 960, delay: stagger(170) },
        '<<'
      )
      .add(cursor, { width: ['0.5em', '200vw'], duration: 650, ease: 'inOutQuart' }, '-=250')
      .call(onReveal, '-=120')
      .add(el, { translateY: ['0%', '-100%'], duration: 600, ease: 'inOutQuart' }, '-=120')
    return () => {
      tl.revert()
    }
    // One run per mount
  }, [])

  return (
    <div ref={root} role='status' className='bg-background fixed inset-0 z-[100] flex items-center justify-center overflow-hidden'>
      <span className='sr-only'>Happy New Year {year}</span>
      <div aria-hidden>
        {BURSTS.map(({ left, top }, i) => (
          <span key={left} className={cn('intro-burst firework', FIREWORK_COLORS[i % 3])} style={{ left, top, transform: 'scale(0)' }} />
        ))}
      </div>
      <div aria-hidden className='text-foreground relative text-[clamp(4rem,14vw,9rem)] leading-none font-extrabold tracking-tight tabular-nums'>
        <span className='intro-cursor bg-signal absolute bottom-[0.06em] left-0 h-[0.09em] w-[0.5em]' />
        <span className='inline-block w-[0.56em]' />
        {[...String(year)].map((digit, i) => (
          <span key={i} className='intro-letter inline-block h-[1em] overflow-hidden align-bottom' style={{ opacity: 0 }}>
            {digit === before[i] ? (
              digit
            ) : (
              <span className='intro-roll block'>
                <span className='block'>{before[i]}</span>
                <span className='dark:text-signal block text-[#D4502F]'>{digit}</span>
              </span>
            )}
          </span>
        ))}
        <p className='intro-wish absolute inset-x-0 top-full mt-4 text-center text-xl font-semibold tracking-normal md:text-3xl' style={{ opacity: 0 }}>
          Happy New Year
        </p>
      </div>
    </div>
  )
}
