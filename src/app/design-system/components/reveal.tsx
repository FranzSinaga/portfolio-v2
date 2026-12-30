'use client'
import { useRef } from 'react'
import { animate, createTimeline, stagger } from 'animejs'

import { useReveal } from '@/hooks'

// Paused entrances for useReveal
const EFFECTS = {
  // Type scale row: the label slides in and the sample rises word by word
  sample: (el: Element) =>
    createTimeline({ autoplay: false })
      .add(el.querySelector('dt')!, { opacity: [0, 1], translateX: [-14, 0], duration: 700, ease: 'outQuart' }, 0)
      .add(el.querySelectorAll('.word'), { translateY: ['110%', '0%'], duration: 1000, delay: stagger(45), ease: 'outExpo' }, 80),
  // Weights: every number counts up from 200, set in the weight it shows
  weights: (el: Element) => {
    // Kept in a data attribute: setup can run twice (Strict Mode), and by then the text already says 200
    const values = [...el.querySelectorAll('dd')].map(dd => ({ dd, to: Number((dd.dataset.weight ??= dd.textContent!)), now: 200 }))
    const draw = () =>
      values.forEach(({ dd, now }) => {
        dd.firstChild!.nodeValue = String(Math.round(now))
        dd.style.fontWeight = String(now)
      })
    draw()
    return animate(values, { autoplay: false, now: (v: unknown) => (v as (typeof values)[number]).to, duration: 1400, ease: 'outQuart', onUpdate: draw })
  },
  // Colour: the light half grows from the left and the dark half from the right until they meet
  swatch: (el: Element) =>
    // Columns follow each other from left to right
    createTimeline({ autoplay: false, delay: (el.getBoundingClientRect().left - el.parentElement!.getBoundingClientRect().left) * 0.3 })
      .add(el.querySelectorAll('.swatch > span'), { scaleX: [0, 1], duration: 900, ease: 'inOutQuart' }, 0)
      .add(el.querySelectorAll(':scope > :not(.swatch)'), { opacity: [0, 1], translateY: [10, 0], duration: 600, delay: stagger(60), ease: 'outQuart' }, 400),
  // Buttons and shapes pop in one after another
  pop: (el: Element) => animate(el.children, { autoplay: false, opacity: [0, 1], scale: [0.6, 1], duration: 600, delay: stagger(70), ease: 'outBack' }),
  // Everything else: children rise in turn
  rise: (el: Element) => animate(el.children, { autoplay: false, opacity: [0, 1], translateY: [14, 0], duration: 700, delay: stagger(70), ease: 'outQuart' })
}

interface RevealProps {
  effect: keyof typeof EFFECTS
  as?: 'div' | 'dl' | 'ul' | 'li'
  className?: string
  children: React.ReactNode
}

export const Reveal = ({ effect, as: Tag = 'div', className, children }: RevealProps) => {
  const ref = useRef<HTMLElement>(null)
  useReveal(ref, EFFECTS[effect])
  return (
    <Tag ref={ref as React.Ref<never>} className={className}>
      {children}
    </Tag>
  )
}
