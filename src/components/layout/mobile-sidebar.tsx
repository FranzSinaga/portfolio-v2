import React from 'react'
import { animate } from 'animejs'
import { motionMs, useHandleOpen, usePresence, useTheme } from '@/hooks'

import MenuList, { ThemeSwitch } from './menu'
import SocialList from '@/components/social'
import { IconLayoutSidebarLeftCollapse } from '@tabler/icons-react'

interface SidebarProps {
  open: boolean
  onOpenChange: (value: boolean) => void
}

export const MobileSidebar = ({ open, onOpenChange }: SidebarProps) => {
  const { isOpen, setIsOpen, ref } = useHandleOpen<HTMLDivElement>(open)

  React.useEffect(() => setIsOpen(open), [open])
  React.useEffect(() => onOpenChange(isOpen), [isOpen])

  const { selectedTheme, switchTheme } = useTheme()
  const backdropRef = React.useRef<HTMLDivElement>(null)
  const mounted = usePresence(open && isOpen, show =>
    Promise.all([
      animate(backdropRef.current!, { opacity: show ? [0, 1] : 0, duration: motionMs(300), ease: 'outQuad' }),
      animate(ref.current!, { translateX: show ? ['-100%', '0%'] : '-100%', duration: motionMs(300), ease: 'outCubic' })
    ])
  )
  return (
    mounted && (
      <div ref={backdropRef} style={{ opacity: 0 }} className='bg-background/70 fixed top-0 right-0 z-50 h-dvh w-dvw backdrop-blur-sm'>
        <div className='flex h-full items-center'>
          <div ref={ref} style={{ transform: 'translateX(-100%)' }} className='bg-background flex h-dvh max-w-[75dvw] flex-col rounded-r-2xl border-r font-mono md:max-w-md'>
            {/* Same height as the page's top bar; the button lines up with the menu icons below */}
            <div className='flex h-14 shrink-0 items-center justify-between border-b px-4'>
              <button type='button' aria-label='Close menu' onClick={() => onOpenChange(false)} className='ml-3 cursor-pointer p-1'>
                <IconLayoutSidebarLeftCollapse size={20} stroke={1.75} />
              </button>
              <ThemeSwitch selectedTheme={selectedTheme ?? 'dark'} setSelectedTheme={switchTheme} />
            </div>
            <div className='custom-scrollbar min-h-0 w-[75dvw] flex-1 px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:w-md'>
              <MenuList selectedTheme={selectedTheme ?? 'dark'} setSelectedTheme={switchTheme} onClick={() => onOpenChange(false)} hideBrand bottom={<SocialList compact />} />
            </div>
          </div>
        </div>
      </div>
    )
  )
}
