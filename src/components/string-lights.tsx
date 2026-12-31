import { cn } from '@/lib'

const [GOLD, CORAL, ICE] = ['#FFC857', '#EE7B5F', '#8FD3FF']
// One 90px tile: a swag of wire with three bulbs. Kept short so `round` barely stretches it, even on a narrow strip
const BULBS = [
  { x: 15, y: 4, color: GOLD },
  { x: 45, y: 7, color: CORAL },
  { x: 75, y: 4, color: ICE }
]

const tile = (content: string) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='90' height='28'>${content}</svg>`)}")`

const WIRE = tile(
  `<path d='M0 1Q45 13 90 1' fill='none' stroke='#6B7391' stroke-width='1.25'/>` +
    BULBS.map(b => `<rect x='${b.x - 1.5}' y='${b.y - 0.5}' width='3' height='3.5' rx='.75' fill='#6B7391'/>`).join('')
)
// One layer per colour, so the colours twinkle in turn
const LIT = BULBS.map(({ x, y, color }) =>
  tile(
    `<g fill='${color}'><circle cx='${x}' cy='${y + 7}' r='11' opacity='.1'/><circle cx='${x}' cy='${y + 7}' r='7' opacity='.18'/><ellipse cx='${x}' cy='${y + 7}' rx='3' ry='4.25'/></g>`
  )
)

/** New Year mode: a row of string lights along a border. `round` fits whole tiles, so it always starts and ends on the wire.
 * `off` shows the bulbs unlit; they light up while the surrounding `group` is hovered. */
export const StringLights = ({ className, off }: { className?: string; off?: boolean }) => (
  <div aria-hidden className={cn('pointer-events-none absolute h-7', className)}>
    <div className='absolute inset-0' style={{ background: `${WIRE} 0 0 / 90px 28px round` }} />
    {LIT.map((image, i) => (
      <div
        key={i}
        className={cn(
          'absolute inset-0',
          off
            ? 'opacity-60 brightness-50 grayscale transition duration-300 group-hover:opacity-100 group-hover:brightness-100 group-hover:grayscale-0 dark:opacity-45 dark:brightness-100'
            : 'animate-pulse motion-reduce:animate-none'
        )}
        style={{ background: `${image} 0 0 / 90px 28px round`, animationDelay: `${i * -0.8}s` }}
      />
    ))}
  </div>
)

/** Lights around the desktop panel: hanging from the top border and running down both sides, clear of the rounded corners. */
export const PanelLights = () => (
  <div aria-hidden className='pointer-events-none absolute inset-0 z-10 hidden lg:block'>
    <StringLights className='inset-x-5 top-0' />
    {/* The side rows are the same strip turned 90 degrees outward; the size container gives them the panel's height as their width */}
    <div className='@container-size absolute top-5 bottom-0 left-0 w-0'>
      <StringLights className='top-0 left-0 w-[100cqh] origin-top-left rotate-90' />
    </div>
    <div className='@container-size absolute top-5 right-0 bottom-0 w-0'>
      <StringLights className='top-full left-0 w-[100cqh] origin-top-left -rotate-90' />
    </div>
  </div>
)
