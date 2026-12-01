'use client'
import { useLayoutEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { animate } from 'animejs'
import { IconMoonStars, IconSun, IconTag } from '@tabler/icons-react'
import { MENUS_LIST, cn } from '@/lib'
import { motionMs } from '@/hooks'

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
            <span className='text-signal-ink'>_</span>franz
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

      {bottom ?? <ThemeSwitch selectedTheme={selectedTheme} setSelectedTheme={setSelectedTheme} className='self-start' />}
    </div>
  )
}

export const ThemeSwitch = ({ selectedTheme, setSelectedTheme, className }: Pick<Props, 'selectedTheme' | 'setSelectedTheme'> & { className?: string }) => {
  const isDark = selectedTheme === 'dark'
  if (!selectedTheme) return null
  return (
    <button
      type='button'
      role='switch'
      aria-checked={isDark}
      aria-label='Dark mode'
      onClick={e => {
        // Reveal the new theme from the centre of the switch (works for keyboard presses too)
        const r = e.currentTarget.getBoundingClientRect()
        setSelectedTheme(isDark ? 'light' : 'dark', { x: r.left + r.width / 2, y: r.top + r.height / 2 })
      }}
      className={cn('bg-muted relative flex h-8 w-16 shrink-0 cursor-pointer items-center justify-between rounded-full border px-[7px]', className)}
    >
      <span className={cn('bg-signal absolute top-[3px] left-[3px] size-6 rounded-full transition-transform motion-reduce:transition-none', isDark && 'translate-x-8')} />
      <IconSun size={16} className={cn('relative transition-colors', isDark ? 'text-muted-foreground' : 'text-[#161618]')} />
      <IconMoonStars size={16} className={cn('relative transition-colors', isDark ? 'text-[#161618]' : 'text-muted-foreground')} />
    </button>
  )
}

// Latest GitHub release, sized to sit beside the theme switch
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
