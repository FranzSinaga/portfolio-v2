import { Theme } from '@/types/theme.type'
import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { useLocalStorage } from 'usehooks-ts'

export type ThemeOrigin = { x: number; y: number }

export const useTheme = () => {
  const [selectedTheme, setSelectedTheme] = useLocalStorage<Theme>('theme', 'dark')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    document.documentElement.classList.remove('dark', 'light')
    document.documentElement.classList.add(selectedTheme)

    setIsLoading(false)
  }, [selectedTheme])

  /**
   * Change theme with a circular reveal growing from `origin` (defaults to screen centre),
   * using the native View Transitions API. Instant where unsupported or with reduced motion.
   */
  const switchTheme = (next: Theme, origin?: ThemeOrigin) => {
    const apply = () => {
      document.documentElement.classList.remove('dark', 'light')
      document.documentElement.classList.add(next)
      // Commit every theme-dependent render (calendar, switch) before the new snapshot is taken
      flushSync(() => setSelectedTheme(next))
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

  return { selectedTheme, setSelectedTheme, switchTheme, isLoading }
}
