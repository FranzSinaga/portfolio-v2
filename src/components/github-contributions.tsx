'use client'
import { useEffect, useState } from 'react'
import { GitHubCalendar } from 'react-github-calendar'

import { useTheme } from '@/hooks'

// Empty -> coral accent, matching the site tokens
const CALENDAR_THEME = {
  light: ['#E2EAE4', '#F9D3C9', '#F4A893', '#EE7B5F', '#A3402A'],
  dark: ['#202023', '#4A2A22', '#7D3F2F', '#BE5A42', '#EE7B5F']
}

// compact: smaller blocks so a full year fits a narrower column (home)
export const GitHubContributions = ({ compact, className = 'mx-auto' }: { compact?: boolean; className?: string }) => {
  const { selectedTheme } = useTheme()
  // Browser only: the data is fetched client-side and the size depends on the window, so a server render couldn't match
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null
  return (
    <GitHubCalendar
      className={className}
      username='franzsinaga'
      showWeekdayLabels={true}
      showTotalCount={false}
      colorScheme={selectedTheme === 'dark' ? 'dark' : 'light'}
      theme={CALENDAR_THEME}
      blockMargin={compact ? 3 : 4}
      blockSize={typeof window !== 'undefined' && window.innerWidth < 640 ? 8 : compact ? 10 : 12}
      fontSize={12}
    />
  )
}
