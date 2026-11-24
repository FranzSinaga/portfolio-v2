'use client'
import React from 'react'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

import { useSmoothScroll, useTheme } from '@/hooks'
import { CommandMenuProvider } from '@/context/command-menu-context'

import MenuList from '@/components/layout/menu'
import BottomSection from '@/components/bottom-section'
import { Intro } from '@/components/intro'
import { CommandMenu } from '@/components/command-menu'
import { MobileSidebar } from '@/components/layout/mobile-sidebar'
import { IconMenu, IconMoodSmile } from '@tabler/icons-react'

const PageWrapper = ({
  children
}: Readonly<{
  children: React.ReactNode
}>) => {
  const pathname = usePathname()
  const { isLoading, selectedTheme, switchTheme } = useTheme()
  const [isOpenSheet, setIsOpenSheet] = React.useState(false)

  const mainRef = React.useRef<HTMLDivElement | null>(null)

  // Intro plays on every full load or reload (not on in-site navigation), never for reduced-motion visitors.
  // 'play': intro only; 'reveal': site mounts under the lifting intro; 'off': site only.
  const [intro, setIntro] = React.useState<'pending' | 'play' | 'reveal' | 'off'>('pending')
  React.useEffect(() => {
    setIntro(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'off' : 'play')
  }, [])

  const lenisRef = useSmoothScroll(mainRef, intro === 'reveal' || intro === 'off')

  // Start each page at the top (through Lenis when it is running, so its position stays in sync)
  React.useEffect(() => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true })
    else if (mainRef.current) mainRef.current.scrollTop = 0
  }, [pathname, lenisRef])

  if (isLoading || intro === 'pending') return <></>
  return (
    <>
      {intro !== 'play' && (
        <div className='mx-auto max-w-412.5 rounded-sm lg:h-dvh lg:overflow-hidden'>
          <div className='flex w-full lg:h-full'>
            {/* MOBILE SIDEBAR */}
            <MobileSidebar
              open={isOpenSheet}
              onOpenChange={e => {
                setIsOpenSheet(e)
              }}
            />
            {/* END MOBILE SIDEBAR */}
            {/* DESKTOP SIDEBAR MENU */}
            <aside id='desktop-sidebar' className='bg-background hidden w-[20dvw] p-5 font-mono lg:block'>
              <MenuList selectedTheme={selectedTheme ?? 'dark'} setSelectedTheme={switchTheme} />
            </aside>
            {/* END DESKTOP SIDEBAR MENU */}

            <main className='bg-content-background w-full min-w-0 rounded-t-[20px] lg:mt-5 lg:mr-5 lg:flex lg:h-[calc(100%-1.25rem)] lg:flex-col lg:border-x lg:border-t lg:shadow-[0_-1px_0_0_hsl(var(--foreground)/0.04),0_24px_60px_-30px_hsl(var(--foreground)/0.25)]'>
              {/* MOBILE SHEET MENU */}
              <div id='mobile-sidebar' className='bg-content-background/85 sticky top-0 z-10 flex items-center justify-between border-b backdrop-blur-md lg:hidden'>
                <button type='button' aria-label='Open menu' onClick={() => setIsOpenSheet(true)} className='text-foreground mr-2 cursor-pointer px-3 py-2.5'>
                  <IconMenu size={22} />
                </button>

                <Image src={selectedTheme === 'light' ? '/logo-black.png' : '/logo-white.png'} width={25} height={25} alt='icons' />
                <IconMoodSmile size={45} className='text-foreground mr-2 px-3' />
              </div>
              {/* END MOBILE SHEET MENU */}

              <div
                ref={mainRef}
                className='custom-scrollbar text-foreground mt-4 min-h-dvh w-full overflow-hidden overflow-x-hidden px-5 pb-5 lg:min-h-0 lg:flex-1 lg:overflow-auto lg:overflow-x-hidden'
              >
                {children}
              </div>
              <CommandMenuProvider>
                <BottomSection />
                <CommandMenu />
              </CommandMenuProvider>
            </main>
          </div>
        </div>
      )}
      {(intro === 'play' || intro === 'reveal') && <Intro onReveal={() => setIntro('reveal')} onDone={() => setIntro('off')} />}
    </>
  )
}

export default PageWrapper
