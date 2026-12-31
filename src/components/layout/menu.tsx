'use client'
import { useLayoutEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { animate } from 'animejs'
import { IconMoonStars, IconSun, IconTag } from '@tabler/icons-react'
import { MENUS_LIST, cn, isNewYearSeason } from '@/lib'
import { Brand } from '@/components/brand'
import { StringLights } from '@/components/string-lights'
import { motionMs, useTheme } from '@/hooks'

import { Theme } from '@/types/theme.type'
import type { ThemeOrigin } from '@/hooks/use-theme'
import type { Release } from '@/lib/github'

interface Props {
  selectedTheme: string
  setSelectedTheme: (value: Theme, origin?: ThemeOrigin) => void
  onClick?: () => void
  hideBrand?: boolean
  // Replaces the theme switch at the bottom (the mobile drawer keeps its switch in the header)
  bottom?: React.ReactNode
}

const MenuList = ({ selectedTheme, setSelectedTheme, onClick, hideBrand, bottom }: Props) => {
  const currentPath = usePathname()

  // The active highlight lives inside the active link (so it always fits it exactly);
  // on a route change it slides there from the previous item's position. -z-10 against the list's
  // stacking context (isolate on the ul) keeps it behind every item it passes, not just its own.
  const indicatorRef = useRef<HTMLSpanElement>(null)
  const lastY = useRef<number | null>(null)
  useLayoutEffect(() => {
    const el = indicatorRef.current
    if (!el) {
      lastY.current = null
      return
    }
    const y = (el.parentElement as HTMLElement).offsetTop
    if (lastY.current !== null && lastY.current !== y) animate(el, { translateY: [lastY.current - y, 0], duration: motionMs(350), ease: 'outCubic' })
    lastY.current = y
  }, [currentPath])

  return (
    <div className='flex h-full w-full flex-col justify-between'>
      <div className='space-y-10'>
        {!hideBrand && (
          <Link href='/' onClick={() => onClick?.()} className='text-foreground mx-auto mt-6 block w-max font-sans text-3xl font-extrabold tracking-tight'>
            <Brand />
          </Link>
        )}
        <nav aria-label='Main'>
          <ul className='relative isolate flex flex-col gap-y-1 text-sm'>
            {MENUS_LIST.map(e => {
              const Icon = e.icon
              const isActive = e.link === '/' ? currentPath === '/' : currentPath.startsWith(e.link)
              return (
                <li key={e.name}>
                  <Link
                    href={e.link}
                    onClick={() => onClick?.()}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'relative flex items-center gap-x-3 rounded-md py-2.5 pl-4 transition-colors',
                      isActive ? 'text-foreground font-semibold' : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
                    )}
                  >
                    {isActive && (
                      <span ref={indicatorRef} aria-hidden className='bg-muted absolute inset-0 -z-10 rounded-md'>
                        <span className='bg-signal absolute inset-y-2 left-0 w-[3px] rounded-full' />
                      </span>
                    )}
                    {Icon && <Icon size={18} />}
                    {e.name}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>

      <div className='mt-6 flex flex-col items-start gap-y-4'>
        {bottom ?? <ThemeSwitch selectedTheme={selectedTheme} setSelectedTheme={setSelectedTheme} />}
        {isNewYearSeason() && <NewYearSwitch />}
      </div>
    </div>
  )
}

// Centre of a pressed control, where the new look is revealed from (works for keyboard presses too)
const centreOf = (el: HTMLElement): ThemeOrigin => {
  const r = el.getBoundingClientRect()
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
}

// Labelled switch with its own string of lights: unlit when off, lit on hover as a preview, twinkling when on
const NewYearSwitch = () => {
  const { isNewYear, toggleNewYear } = useTheme()
  return (
    <button
      type='button'
      role='switch'
      aria-checked={isNewYear}
      onClick={e => toggleNewYear(centreOf(e.currentTarget))}
      className='group bg-muted text-foreground relative flex w-full cursor-pointer items-center justify-between gap-x-2 rounded-b-lg border px-3 pt-7 pb-2.5 text-xs font-semibold'
    >
      <StringLights off={!isNewYear} className='-inset-x-px -top-px' />
      <span className='whitespace-nowrap'>New Year mode</span>
      <span
        aria-hidden
        className={cn('flex h-5 w-9 shrink-0 items-center rounded-full border px-0.5 transition-colors', isNewYear ? 'bg-signal border-signal' : 'border-muted-foreground')}
      >
        <span className={cn('size-3.5 rounded-full transition motion-reduce:transition-none', isNewYear ? 'translate-x-4 bg-[#161618]' : 'bg-muted-foreground')} />
      </span>
    </button>
  )
}

export const ThemeSwitch = ({ selectedTheme, setSelectedTheme }: Pick<Props, 'selectedTheme' | 'setSelectedTheme'>) => {
  const isDark = selectedTheme === 'dark'
  if (!selectedTheme) return null
  return (
    <button
      type='button'
      role='switch'
      aria-checked={isDark}
      aria-label='Dark mode'
      onClick={e => setSelectedTheme(isDark ? 'light' : 'dark', centreOf(e.currentTarget))}
      className='bg-muted relative flex h-8 w-16 shrink-0 cursor-pointer items-center justify-between rounded-full border px-[7px]'
    >
      <span className={cn('bg-signal absolute top-[3px] left-[3px] size-6 rounded-full transition-transform motion-reduce:transition-none', isDark && 'translate-x-8')} />
      <IconSun size={16} className={cn('relative transition-colors', isDark ? 'text-muted-foreground' : 'text-[#161618]')} />
      <IconMoonStars size={16} className={cn('relative transition-colors', isDark ? 'text-[#161618]' : 'text-muted-foreground')} />
    </button>
  )
}

// Latest GitHub release, shown in the bottom status bar
export const ReleaseLink = ({ release }: { release: Release }) => (
  <a
    target='_blank'
    rel='noopener noreferrer'
    href={release.url}
    className='bg-muted text-muted-foreground hover:text-foreground flex h-8 shrink-0 items-center gap-x-1.5 rounded-full border px-3 text-xs font-semibold transition-colors'
  >
    <IconTag size={14} className='text-signal-ink' />
    {release.tag}
  </a>
)

export default MenuList
