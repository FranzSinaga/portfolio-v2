'use client'
import { useRef, useState } from 'react'
import { animate, createTimeline, stagger } from 'animejs'
import { IconArrowDown } from '@tabler/icons-react'
import { useIsClient } from 'usehooks-ts'

import SocialList from '@/components/social'
import { useReveal } from '@/hooks'
import { cn } from '@/lib'

import { FIREWORK_COLORS } from '@/components/new-year-intro'

import { LensWords, NameLens, useLens } from './name-lens'
import { Salvo, YearBelow, YearInGrid } from './new-year-hero'

const ROLE = 'Software Engineer'
const PITCH = 'in Indonesia, building enterprise web apps with React, Vue and TypeScript.'

// One load sequence: the dot grid spreads from the centre while the greeting rises, the name sweeps (CSS, see .name-lens),
// then the subtitle rises word by word, the contact buttons pop in, the scroll arrow drops, and the 👋 sends out the first wave
const handCentre = (hero: Element): [number, number] => {
  const b = hero.querySelector('.wave')!.getBoundingClientRect()
  return [b.x + b.width / 2, b.y + b.height / 2]
}

const WAVE_SPEED = 0.8 // px per ms

// A coral ring crosses the dot grid from a point on screen. Letters (name and subtitle) thin out and buttons bob as it reaches them.
const sendWave = (hero: HTMLElement, x: number, y: number) => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const box = hero.getBoundingClientRect()

  // New Year mode: just a firework at that point, no wave across the hero
  if (document.documentElement.classList.contains('new-year')) {
    const firework = document.createElement('span')
    firework.className = `firework hero-firework ${FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)]}`
    firework.style.left = `${x - box.left}px`
    firework.style.top = `${y - box.top}px`
    // Both of its animations end together
    firework.onanimationend = () => firework.remove()
    hero.querySelector('.hero-waves')!.append(firework)
    return
  }

  const reach = Math.hypot(Math.max(x - box.left, box.right - x), Math.max(y - box.top, box.bottom - y))
  const arrival = (el: unknown) => {
    const b = (el as Element).getBoundingClientRect()
    return Math.hypot(b.x + b.width / 2 - x, b.y + b.height / 2 - y) / WAVE_SPEED
  }

  // One layer per wave, so quick taps overlap instead of cutting each other off
  const ring = document.createElement('span')
  ring.className = 'hero-wave'
  ring.style.setProperty('--wave-x', `${x - box.left}px`)
  ring.style.setProperty('--wave-y', `${y - box.top}px`)
  hero.querySelector('.hero-waves')!.append(ring)
  animate(ring, {
    '--wave-r': ['0px', `${reach}px`],
    opacity: { from: 1, to: 0, ease: 'inQuad' },
    duration: reach / WAVE_SPEED,
    ease: 'linear',
    onComplete: () => ring.remove()
  })

  animate(hero.querySelectorAll('[data-letter]'), {
    '--w': [
      { to: 1, duration: 160, ease: 'outQuad' },
      { to: 0, duration: 700, ease: 'outQuart' }
    ],
    delay: arrival
  })

  animate(hero.querySelectorAll('.hero-social a'), {
    translateY: [
      { to: -8, duration: 160, ease: 'outQuad' },
      { to: 0, duration: 700, ease: 'outBounce' }
    ],
    delay: arrival
  })
}

export const Hero = () => {
  const ref = useRef<HTMLDivElement>(null)
  const [waved, setWaved] = useState(false)
  // The year is left out of the server HTML: a page cached before the year changes would disagree with the browser
  const isClient = useIsClient()
  useLens(ref)

  useReveal(ref, el =>
    createTimeline({ autoplay: false, defaults: { ease: 'outExpo' } })
      .add(el.querySelector('.hero-grid')!, { '--grid-r': ['0px', '520px'], duration: 2000, ease: 'outQuart' }, 0)
      .add(el.querySelectorAll('.hero-hello .word'), { translateY: ['110%', '0%'], duration: 900 }, 0)
      .add(el.querySelectorAll('.hero-subtitle .word'), { translateY: ['110%', '0%'], duration: 900, delay: stagger(22) }, 1000)
      .add(el.querySelectorAll('.hero-social a'), { opacity: [0, 1], scale: [0.6, 1], duration: 700, delay: stagger(90), ease: 'outBack' }, 1400)
      .add(el.querySelector('.hero-arrow')!, { opacity: [0, 1], translateY: [-14, 0], duration: 700 }, 1850)
      .call(() => sendWave(el, ...handCentre(el)), 2300)
      .add(el.querySelector('.hero-hint')!, { opacity: [0, 1], scale: [0.6, 1], duration: 600, ease: 'outBack' }, 3000)
  )

  return (
    <div
      ref={ref}
      // Links keep their own click. The hint button waves from the hand, which also covers keyboard presses (no pointer position).
      onClick={e => {
        const target = e.target as Element
        if (target.closest('a')) return
        const [x, y] = target.closest('button') ? handCentre(e.currentTarget) : [e.clientX, e.clientY]
        sendWave(e.currentTarget, x, y)
        setWaved(true)
      }}
      className='relative flex h-dvh flex-col items-center justify-center overflow-hidden pb-20 [-webkit-tap-highlight-color:transparent] lg:h-full'
    >
      <div
        aria-hidden
        className='hero-grid pointer-events-none absolute inset-0 bg-[radial-gradient(hsl(var(--foreground)/0.14)_1px,transparent_1px)] mask-[radial-gradient(var(--grid-r,520px)_circle_at_center,white,transparent)] bg-size-[22px_22px] bg-center'
      />
      <div aria-hidden className='hero-waves pointer-events-none absolute inset-0' />
      {isClient && <YearInGrid />}
      <Salvo />
      <div className='text-foreground relative flex flex-col'>
        <p className='hero-hello text-muted-foreground relative ml-1 text-lg md:text-xl'>
          <span className='-mb-[0.15em] inline-block overflow-clip pb-[0.15em]'>
            <span className='word inline-block'>
              Hello there <span className='wave cursor-pointer'>👋</span>, I&apos;m
            </span>
          </span>
          {/* Says the hero is clickable, until the first click. 6em is the middle of the hand. */}
          <span className='hero-hint absolute bottom-full left-[6em] mb-2.5 origin-bottom -translate-x-1/2 motion-reduce:hidden'>
            <button
              type='button'
              className={cn(
                'bg-signal relative block cursor-pointer rounded-xl px-3.5 py-2 text-center text-sm leading-tight font-semibold whitespace-nowrap text-[#161618] transition-[opacity,visibility] duration-300',
                waved && 'invisible opacity-0'
              )}
            >
              <span aria-hidden className='bg-signal absolute -bottom-1 left-1/2 size-2.5 -translate-x-1/2 rotate-45 rounded-[2px]' />
              <span className='pointer-coarse:hidden'>Click</span>
              <span className='hidden pointer-coarse:inline'>Tap</span> 👋 <span className='new-year:hidden'>to wave back</span>
              <span className='new-year:inline hidden'>for fireworks</span>
              <span className='mt-0.5 block text-xs font-medium'>or anywhere around it</span>
            </button>
          </span>
        </p>
        <NameLens />
        <p className='hero-subtitle mt-6 ml-1 max-w-98 text-lg leading-snug md:text-xl'>
          <span className='sr-only'>
            {ROLE} {PITCH}
          </span>
          <span aria-hidden>
            <span className='font-semibold'>
              <LensWords text={ROLE} />
            </span>{' '}
            <span className='text-muted-foreground'>
              <LensWords text={PITCH} />
            </span>
          </span>
        </p>
        <div className='hero-social mt-8 ml-1'>
          <SocialList />
        </div>
        {isClient && <YearBelow />}
      </div>
      <div className='hero-arrow absolute bottom-6 left-1/2 -translate-x-1/2'>
        <a href='#overview' aria-label='Scroll to overview' className='text-muted-foreground hover:text-signal block p-2 transition-colors'>
          <IconArrowDown size={22} className='motion-safe:animate-bounce' />
        </a>
      </div>
    </div>
  )
}
