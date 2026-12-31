'use client'
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { motionMs, useSmoothScroll, useTheme } from '@/hooks'
import { CommandMenuProvider } from '@/context/command-menu-context'

import MenuList from '@/components/layout/menu'
import BottomSection from '@/components/bottom-section'
import { Brand } from '@/components/brand'
import { Intro } from '@/components/intro'
import { NewYearIntro } from '@/components/new-year-intro'
import { PanelLights, StringLights } from '@/components/string-lights'
import { CommandMenu } from '@/components/command-menu'
import { MobileSidebar } from '@/components/layout/mobile-sidebar'
import { IconLayoutSidebarLeftExpand } from '@tabler/icons-react'
import type { Release } from '@/lib/github'

const PageWrapper = ({
  children,
  release
}: Readonly<{
  children: React.ReactNode
  release: Release | null
}>) => {
  const pathname = usePathname()
  const { isLoading, selectedTheme, switchTheme, isNewYear } = useTheme()
  const [isOpenSheet, setIsOpenSheet] = React.useState(false)

  const mainRef = React.useRef<HTMLDivElement | null>(null)

  // Intro plays on every full load or reload (not on in-site navigation), never for reduced-motion visitors.
  // 'play': intro only; 'reveal': site mounts under the lifting intro; 'off': site only.
  const [intro, setIntro] = React.useState<'pending' | 'play' | 'reveal' | 'off'>('pending')
  React.useEffect(() => {
    setIntro(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'off' : 'play')
  }, [])

  // Every switch of New Year mode plays an intro over the mounted site: the New Year one going on, the usual one going off
  const [introNewYear, setIntroNewYear] = React.useState(isNewYear)
  if (introNewYear !== isNewYear) {
    setIntroNewYear(isNewYear)
    if (intro === 'reveal' || intro === 'off') setIntro(motionMs(1) ? 'reveal' : 'off')
  }
  const ModeIntro = isNewYear ? NewYearIntro : Intro

  const lenisRef = useSmoothScroll(mainRef, intro === 'reveal' || intro === 'off')

  // Start each page at the top (through Lenis when it is running, so its position stays in sync)
  React.useEffect(() => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true })
    else if (mainRef.current) mainRef.current.scrollTop = 0
  }, [pathname, lenisRef])

  // Before the theme and intro are known (the server render and hydration), the page is still rendered but hidden,
  // so the HTML that crawlers fetch contains the content; visitors see nothing until the intro or site mounts
  if (isLoading || intro === 'pending') return <div hidden>{children}</div>
  return (
    <>
      {intro !== 'play' && (
        <div className='mx-auto max-w-412.5 rounded-sm lg:h-dvh lg:overflow-hidden'>
          <div className='flex w-full lg:h-full'>
            {/* MOBILE SIDEBAR */}
            <MobileSidebar open={isOpenSheet} onOpenChange={setIsOpenSheet} />
            {/* END MOBILE SIDEBAR */}
            {/* DESKTOP SIDEBAR MENU */}
            <aside id='desktop-sidebar' className='bg-background hidden w-[clamp(16rem,20dvw,19.5rem)] shrink-0 px-5 pt-5 pb-1.5 font-mono lg:block'>
              <MenuList selectedTheme={selectedTheme ?? 'dark'} setSelectedTheme={switchTheme} />
            </aside>
            {/* END DESKTOP SIDEBAR MENU */}

            <main className='bg-content-background relative w-full min-w-0 rounded-t-[20px] lg:mt-5 lg:mr-5 lg:flex lg:h-[calc(100%-1.25rem)] lg:flex-col lg:border-x lg:border-t lg:shadow-[0_-1px_0_0_hsl(var(--foreground)/0.04),0_24px_60px_-30px_hsl(var(--foreground)/0.25)]'>
              {isNewYear && <PanelLights />}
              {/* MOBILE SHEET MENU */}
              <div id='mobile-sidebar' className='bg-content-background/85 sticky top-0 z-10 flex h-14 items-center border-b backdrop-blur-md lg:hidden'>
                <button type='button' aria-label='Open menu' onClick={() => setIsOpenSheet(true)} className='text-foreground ml-2 cursor-pointer px-3 py-2.5'>
                  <IconLayoutSidebarLeftExpand size={24} stroke={1.75} />
                </button>
                <Link href='/' className='text-foreground absolute left-1/2 -translate-x-1/2 font-sans text-2xl font-extrabold tracking-tight'>
                  <Brand />
                </Link>
                {isNewYear && <StringLights className='inset-x-0 top-full' />}
              </div>
              {/* END MOBILE SHEET MENU */}

              <div
                ref={mainRef}
                className='custom-scrollbar text-foreground mt-4 min-h-dvh w-full overflow-hidden overflow-x-hidden px-5 pb-5 lg:min-h-0 lg:flex-1 lg:overflow-auto lg:overflow-x-hidden'
              >
                {children}
              </div>
              <CommandMenuProvider>
                <BottomSection release={release} />
                <CommandMenu />
              </CommandMenuProvider>
            </main>
          </div>
        </div>
      )}
      {(intro === 'play' || intro === 'reveal') && <ModeIntro onReveal={() => setIntro('reveal')} onDone={() => setIntro('off')} />}
    </>
  )
}

export default PageWrapper
