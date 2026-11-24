import React from 'react'
import { animate } from 'animejs'
import { motionMs, useHandleOpen, usePresence, useTheme } from '@/hooks'

import MenuList from './menu'
import { IconX } from '@tabler/icons-react'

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
    <>
      {mounted && (
        <div ref={backdropRef} style={{ opacity: 0 }} className='bg-background/70 fixed top-0 right-0 z-50 h-dvh w-dvw backdrop-blur-sm'>
          <div className='flex h-full items-center'>
            <div ref={ref} style={{ transform: 'translateX(-100%)' }} className='bg-background max-w-[75dvw] rounded-r-2xl border-r py-2 font-mono md:max-w-md'>
              <div className='custom-scrollbar h-dvh w-[75dvw] p-4 md:w-md'>
                <div className='relative'>
                  <div className='absolute right-0 cursor-pointer'>
                    <IconX size={20} />
                  </div>
                </div>
                <MenuList selectedTheme={selectedTheme ?? 'dark'} setSelectedTheme={switchTheme} onClick={() => onOpenChange(false)} />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
