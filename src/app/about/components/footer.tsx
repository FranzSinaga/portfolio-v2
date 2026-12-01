'use client'
import { GitHubCalendar } from 'react-github-calendar'

import BlurFade from '@/components/magicui/blur-fade'
import { useTheme } from '@/hooks'
import SocialList from '@/components/social'

// Empty -> coral accent, matching the site tokens
const CALENDAR_THEME = {
  light: ['#E2EAE4', '#F9D3C9', '#F4A893', '#EE7B5F', '#A3402A'],
  dark: ['#202023', '#4A2A22', '#7D3F2F', '#BE5A42', '#EE7B5F']
}

export const Footer = () => {
  const { selectedTheme } = useTheme()
  return (
    <div className='flex flex-col items-center text-center'>
      <BlurFade inView delay={0.2} initialDelay={0.8} className='mb-16 w-full md:mb-20'>
        <GitHubCalendar
          className='mx-auto'
          username='franzsinaga'
          showWeekdayLabels={true}
          showTotalCount={false}
          colorScheme={selectedTheme === 'dark' ? 'dark' : 'light'}
          theme={CALENDAR_THEME}
          blockMargin={4}
          blockSize={typeof window !== 'undefined' && window.innerWidth < 640 ? 8 : 12}
          fontSize={12}
        />
      </BlurFade>
      <BlurFade inView delay={0.4} initialDelay={1}>
        <h2 className='text-4xl font-extrabold md:text-6xl'>Get to know me!</h2>
      </BlurFade>
      <BlurFade inView delay={0.6} initialDelay={1.2} className='mt-3'>
        <h4 className='text-muted-foreground mx-auto max-w-xl font-normal'>Whether you have a question or just want to say hi, I’ll try my best to get back to you!</h4>
      </BlurFade>
      <BlurFade inView delay={0.8} initialDelay={1.4} className='mt-8'>
        <SocialList />
      </BlurFade>
    </div>
  )
}
