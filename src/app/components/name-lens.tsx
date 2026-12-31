'use client'
import { Fragment, useEffect, type CSSProperties, type RefObject } from 'react'

const LINES = ['Franz', 'Sinaga']
const SUBTITLE_RADIUS = 90 // px

// Every [data-letter] in the hero (the name and the subtitle) thins out and turns coral near the pointer.
// JS only sets --p (0 to 1) per letter; the weight and colour live in globals.css.
export const useLens = (ref: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    const h1 = ref.current!.querySelector('h1')!
    const letters = [...ref.current!.querySelectorAll<HTMLElement>('[data-letter]')]
    const inName = letters.map(el => h1.contains(el))
    const current = letters.map(() => 0)
    let pointer: { x: number; y: number } | null = null
    let frame = 0

    const step = () => {
      frame = 0
      const nameRadius = parseFloat(getComputedStyle(h1).fontSize) * 1.4
      // Read every box before writing, so the frame lays out once
      const targets = letters.map((el, i) => {
        if (!pointer) return 0
        const box = el.getBoundingClientRect()
        const radius = inName[i] ? nameRadius : SUBTITLE_RADIUS
        const near = Math.max(0, 1 - Math.hypot(box.x + box.width / 2 - pointer.x, box.y + box.height / 2 - pointer.y) / radius)
        return near * near * (3 - 2 * near)
      })
      let settling = false
      letters.forEach((el, i) => {
        current[i] += (targets[i] - current[i]) * 0.15
        if (Math.abs(targets[i] - current[i]) < 0.001) current[i] = targets[i]
        else settling = true
        el.style.setProperty('--p', current[i].toFixed(3))
      })
      if (settling) frame = requestAnimationFrame(step)
    }
    const kick = () => {
      frame ||= requestAnimationFrame(step)
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      pointer = { x: e.clientX, y: e.clientY }
      kick()
    }
    const leave = (e: PointerEvent) => {
      if (e.relatedTarget) return
      pointer = null
      kick()
    }

    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerout', leave)
    // The page scrolls inside the main panel, not the window: capture catches it
    document.addEventListener('scroll', kick, { capture: true, passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerout', leave)
      document.removeEventListener('scroll', kick, { capture: true })
    }
  }, [])
}

// Home name: the letters sweep up the weight axis one after another on load (.name-lens in globals.css)
export const NameLens = () => {
  let index = 0
  return (
    <h1 aria-label={LINES.join(' ')} data-text={LINES.join('\n')} className='name-lens mt-2 text-[27vw] leading-[0.86] md:text-[clamp(4.25rem,7vw,6.5rem)]'>
      <span aria-hidden>
        {LINES.map((line, l) => (
          <Fragment key={line}>
            {l > 0 && <br />}
            {[...line].map(char => (
              <span key={index} data-letter style={{ '--i': index++ } as CSSProperties}>
                {char}
              </span>
            ))}
          </Fragment>
        ))}
      </span>
    </h1>
  )
}

// Subtitle words: SplitWords' rising box, plus letters that react like the name's. The hidden copy (data-text) keeps
// each word at its resting width, so the lines never re-wrap while letters thin.
export const LensWords = ({ text }: { text: string }) =>
  text.split(' ').map((word, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <span data-text={word} className='lens-word -mb-[0.15em] overflow-y-clip pb-[0.15em]'>
        <span className='word'>
          {[...word].map((char, c) => (
            <span key={c} data-letter>
              {char}
            </span>
          ))}
        </span>
      </span>
    </Fragment>
  ))
