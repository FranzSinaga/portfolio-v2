'use client'
import React from 'react'
import { animate } from 'animejs'
import { useRouter } from 'next/navigation'
import { startProgress } from '@/components/top-progress'

import { useCommandMenuContext } from '@/context/command-menu-context'
import { motionMs, useTheme, useHandleOpen, usePresence } from '@/hooks'
import { MENUS_LIST, THEMES_LIST, isNewYearSeason } from '@/lib'

import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from './ui/command'
import { IconConfetti, IconSearch } from '@tabler/icons-react'

export const CommandMenu = () => {
  const { push } = useRouter()

  const { isOpen: open, setIsOpen: setOpen } = useCommandMenuContext()

  const { isOpen, setIsOpen, ref } = useHandleOpen<HTMLDivElement>(open)
  const { switchTheme, selectedTheme, isNewYear, toggleNewYear } = useTheme()
  const listRef = React.useRef<HTMLDivElement | null>(null)
  const backdropRef = React.useRef<HTMLDivElement>(null)
  const mounted = usePresence(open && isOpen, show =>
    Promise.all([
      animate(backdropRef.current!, { opacity: show ? [0, 1] : 0, duration: motionMs(300), ease: 'outQuad' }),
      animate(ref.current!, { scale: show ? [0, 1] : 0, duration: motionMs(300), ease: show ? 'outBack(1.2)' : 'inQuad' })
    ])
  )

  React.useEffect(() => setOpen(isOpen), [isOpen])
  React.useEffect(() => {
    setIsOpen(open)
    setTimeout(() => {
      if (open && listRef.current) {
        listRef.current.scrollTop = 0
      }
    }, 100)
  }, [open])
  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        if (!open) setOpen(true)
      }
    }

    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [])

  return (
    mounted && (
      <div ref={backdropRef} style={{ opacity: 0 }} className='text-foreground bg-background/40 fixed top-0 right-0 z-50 h-dvh w-dvw backdrop-blur-sm'>
        <div className='flex h-full items-center justify-center'>
          <div
            ref={ref}
            style={{ transform: 'scale(0)' }}
            className='bg-content-background w-lg max-w-[calc(100vw-2rem)] rounded-xl border py-2 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.5)]'
          >
            <Command label='Command Menu' loop shouldFilter>
              <div className='flex items-center justify-between border-b'>
                <div className='flex items-center justify-center gap-x-2 px-4 pb-2'>
                  <IconSearch size='15' />
                  <CommandInput placeholder='Search...' />
                </div>
              </div>

              {/* Content */}
              <CommandList ref={listRef}>
                <CommandEmpty>No results found.</CommandEmpty>
                <CommandGroup heading='Menus'>
                  {MENUS_LIST.map(e => {
                    const Icon = e.icon
                    return (
                      <CommandItem
                        key={e.link}
                        value={e.name}
                        onSelect={() => {
                          startProgress(e.link)
                          push(e.link)
                          setOpen(false)
                        }}
                      >
                        <div className='flex items-center gap-2 px-2 py-1'>
                          {Icon && <Icon />}
                          <p className='text-sm'>{e.name}</p>
                        </div>
                      </CommandItem>
                    )
                  })}
                </CommandGroup>

                <CommandGroup heading='Themes'>
                  {THEMES_LIST.filter(e => e.value !== selectedTheme).map(({ value, name, icon: Icon }) => (
                    <CommandItem
                      key={value}
                      value={value}
                      onSelect={() => {
                        setOpen(false)
                        switchTheme(value)
                      }}
                    >
                      <div className='flex items-center gap-2 px-2 py-1'>
                        <Icon />
                        <p className='text-sm'>{name}</p>
                      </div>
                    </CommandItem>
                  ))}
                  {isNewYearSeason() && (
                    <CommandItem
                      value='new-year'
                      onSelect={() => {
                        setOpen(false)
                        toggleNewYear()
                      }}
                    >
                      <div className='flex items-center gap-2 px-2 py-1'>
                        <IconConfetti />
                        <p className='text-sm'>Turn {isNewYear ? 'off' : 'on'} New Year mode</p>
                      </div>
                    </CommandItem>
                  )}
                </CommandGroup>
              </CommandList>
            </Command>
          </div>
        </div>
      </div>
    )
  )
}
