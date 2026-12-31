import { isNewYearSeason } from '@/lib'
import { Theme } from '@/types/theme.type'
import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { useLocalStorage } from 'usehooks-ts'

export type ThemeOrigin = { x: number; y: number }

// New Year is a mode on top of either theme: its class sits next to dark or light and swaps the palette
const applyClasses = (theme: Theme, newYear: boolean) => {
  const { classList } = document.documentElement
  classList.remove('dark', 'light')
  classList.add(theme)
  classList.toggle('new-year', newYear)
}

export const useTheme = () => {
  const [selectedTheme, setSelectedTheme] = useLocalStorage<Theme>('theme', 'dark')
  // On during the New Year season unless the visitor turned it off, always off outside it
  const [wantsNewYear, setWantsNewYear] = useLocalStorage('new-year-mode', true)
  const isNewYear = wantsNewYear && isNewYearSeason()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    applyClasses(selectedTheme, isNewYear)

    setIsLoading(false)
  }, [selectedTheme, isNewYear])

  /**
   * Change theme and/or New Year mode with a circular reveal growing from `origin` (defaults to screen centre),
   * using the native View Transitions API. Instant where unsupported or with reduced motion.
   */
  const change = (theme: Theme, newYear: boolean, origin?: ThemeOrigin) => {
    const apply = () => {
      applyClasses(theme, newYear)
      // Commit every theme-dependent render (calendar, switch) before the new snapshot is taken
      flushSync(() => {
        setSelectedTheme(theme)
        // Only saved when switched, so a theme change outside the season doesn't turn it off for the next one
        if (newYear !== isNewYear) setWantsNewYear(newYear)
      })
    }
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return apply()

    const { x, y } = origin ?? { x: innerWidth / 2, y: innerHeight / 2 }
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 600, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' }
      )
    })
  }

  const switchTheme = (next: Theme, origin?: ThemeOrigin) => change(next, isNewYear, origin)
  const toggleNewYear = (origin?: ThemeOrigin) => change(selectedTheme, !isNewYear, origin)

  return { selectedTheme, setSelectedTheme, switchTheme, isNewYear, toggleNewYear, isLoading }
}
