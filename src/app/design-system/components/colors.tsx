'use client'
import { useEffect, useRef, useState } from 'react'

import { useTheme } from '@/hooks'

import { Reveal } from './reveal'

/** Copy that differs in New Year mode, switched in CSS so the server HTML never disagrees with the browser. */
export const Swap = ({ usual, newYear }: { usual: string; newYear: string }) => (
  <>
    <span className='new-year:hidden'>{usual}</span>
    <span className='new-year:inline hidden'>{newYear}</span>
  </>
)

const COLORS = [
  { name: 'Shell', token: '--background', role: 'Behind the framed panel' },
  { name: 'Panel', token: '--content-background', role: 'The page itself' },
  { name: 'Ink', token: '--foreground', role: 'Text and primary buttons' },
  { name: 'Muted ink', token: '--muted-foreground', role: 'Descriptions and secondary text' },
  { name: 'Fill', token: '--muted', role: 'Skeletons, active nav and image wells' },
  { name: 'Hairline', token: '--border', role: 'Borders, dividers and inputs' },
  { name: <Swap usual='Coral' newYear='Gold' />, token: '--signal', role: 'The only accent: active nav, links, status, selection' },
  { name: <Swap usual='Coral ink' newYear='Gold ink' />, token: '--signal-ink', role: 'The accent as text and focus ring on light' },
  { name: 'Danger', token: '--destructive', role: 'Destructive actions only' }
]

const toHex = (rgb: string) =>
  '#' +
  rgb
    .match(/[\d.]+/g)!
    .slice(0, 3)
    .map(n => Math.round(Number(n)).toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase()

// The halves carry the `light` and `dark` classes, so each resolves the tokens in globals.css for its own theme (and for
// New Year mode when that is on). The hex values are read back from the rendered halves: nothing here repeats a colour.
export const Colors = () => {
  const { isNewYear } = useTheme()
  const ref = useRef<HTMLUListElement>(null)
  const [hex, setHex] = useState<string[]>([])
  useEffect(() => {
    setHex([...ref.current!.querySelectorAll('.swatch > span')].map(half => toHex(getComputedStyle(half).backgroundColor)))
  }, [isNewYear])

  return (
    <ul ref={ref} className='grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3'>
      {COLORS.map(({ name, token, role }, i) => (
        <Reveal as='li' effect='swatch' key={token}>
          <div className='swatch flex h-20 overflow-hidden rounded-lg border'>
            <span className='light flex-1 origin-left' style={{ background: `hsl(var(${token}))` }} />
            <span className='dark flex-1 origin-right' style={{ background: `hsl(var(${token}))` }} />
          </div>
          <p className='mt-3 font-semibold'>{name}</p>
          <p className='text-muted-foreground text-sm'>{role}</p>
          <p className='text-muted-foreground mt-2 text-sm tabular-nums'>
            Light {hex[i * 2]}, dark {hex[i * 2 + 1]}
          </p>
          <code className='text-muted-foreground mt-1 block font-mono text-xs'>{token}</code>
        </Reveal>
      ))}
    </ul>
  )
}
