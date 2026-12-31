import type { CSSProperties } from 'react'

import { FIREWORK_COLORS } from '@/components/new-year-intro'
import { cn } from '@/lib'

// 3x5 dot-matrix digits, row by row
const DIGITS = [
  '111101101101111',
  '010110010010111',
  '111001111100111',
  '111001111001111',
  '101101111001001',
  '111100111001111',
  '111100111101111',
  '111001001001001',
  '111101111101111',
  '111101111001111'
]

// Digits made of lit dots, one unit per dot, that switch on one after another from `start`
const LightDigits = ({ text, start = 0, className, style }: { text: string; start?: number; className?: string; style?: CSSProperties }) => {
  const dots = [...text].flatMap((digit, d) => [...DIGITS[+digit]].flatMap((on, i) => (on === '1' ? { x: d * 4 + (i % 3) + 0.5, y: Math.floor(i / 3) + 0.5 } : [])))
  return (
    <svg aria-hidden viewBox={`0 0 ${text.length * 4 - 1} 5`} className={cn('fill-signal pointer-events-none absolute', className)} style={style}>
      {dots.map(({ x, y }, i) => (
        <g key={i} className='light-dot' style={{ '--i': start + i } as CSSProperties}>
          <circle cx={x} cy={y} r='.46' opacity='.16' />
          <circle cx={x} cy={y} r='.2' />
        </g>
      ))}
    </svg>
  )
}

const year = () => String(new Date().getFullYear())

/**
 * From xl: the year in the hero's own dot grid, half on each side of the name, mirrored around the centre. The grid has a dot
 * at the exact centre, so whole steps of 22px from there make the lit dots cover its dots.
 */
export const YearInGrid = () =>
  [year().slice(0, 2), year().slice(2)].map((half, i) => (
    <LightDigits
      key={i}
      text={half}
      start={i * 20}
      className='new-year:xl:block hidden w-[154px]'
      style={{ top: 'calc(50% - 99px)', left: i ? 'calc(50% + round(25% + 33px, 22px) - 11px)' : 'calc(50% - round(25% + 33px, 22px) - 143px)' }}
    />
  ))

/** Below xl there is no room beside the name: a small one under the contact buttons. */
export const YearBelow = () => <LightDigits text={year()} className='new-year:block xl:new-year:hidden top-full left-1 mt-6 hidden w-[165px]' />

const SALVO = [
  { left: '14%', top: '20%' },
  { left: '86%', top: '16%' },
  { left: '22%', top: '82%' },
  { left: '79%', top: '80%' },
  { left: '52%', top: '10%' }
]

/** One round of fireworks around the name when the hero appears in New Year mode (CSS waits for the intro to leave). Clicks set off more, see sendWave. */
export const Salvo = () => (
  <div aria-hidden className='new-year:block pointer-events-none absolute inset-0 hidden'>
    {SALVO.map(({ left, top }, i) => (
      <span key={left} className={cn('firework hero-firework', FIREWORK_COLORS[i % 3])} style={{ left, top, animationDelay: `${600 + i * 320}ms` }} />
    ))}
  </div>
)
