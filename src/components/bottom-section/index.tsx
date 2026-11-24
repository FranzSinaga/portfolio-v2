import { useCommandMenuContext } from '@/context/command-menu-context'

import ShowDateTime from './date-time'
import { getOS } from '@/lib'
import { IconCommand, IconGitBranch, IconSearch } from '@tabler/icons-react'

const BottomSection = () => {
  const { setIsOpen } = useCommandMenuContext()

  return (
    <div className='hidden w-full shrink-0 lg:block'>
      <div className='bg-content-background text-muted-foreground w-full border-t px-5 py-1 font-mono'>
        <div className='mx-auto mt-1 flex max-w-300 flex-col-reverse items-center justify-between gap-y-1 lg:flex-row'>
          <div className='flex items-center justify-center gap-x-1.5'>
            <span className='relative flex h-2 w-2'>
              <span className='bg-signal absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 motion-reduce:animate-none'></span>
              <span className='bg-signal relative inline-flex h-2 w-2 rounded-full'></span>
            </span>
            <p className='text-xs font-semibold'>All systems normal</p>
          </div>

          <div className='flex items-center justify-between gap-2'>
            {/* Command Menu */}
            <button
              type='button'
              className='hover:bg-accent hover:text-foreground flex cursor-pointer items-center gap-1.5 rounded-md border px-2 py-1 transition-colors'
              onClick={() => setIsOpen(true)}
            >
              <span className='flex items-center gap-x-1'>
                <IconSearch size={12} />
                <p className='text-xs font-semibold'>Search</p>
              </span>
              <span className='flex items-center gap-x-0.5 font-extralight'>
                <Shortcut />
                <p className='text-xs'>+</p>
                <p className='text-xs'>K</p>
              </span>
            </button>

            <a
              target='_blank'
              href='https://github.com/FranzSinaga/portfolio-v2'
              className='hover:bg-accent hover:text-foreground flex cursor-pointer items-center gap-1 rounded-md border px-2 py-1 transition-colors'
            >
              <IconGitBranch size={14} className='text-signal-ink' />
              <p className='text-xs font-semibold'>master</p>
            </a>
            <div className='border-l pl-2'>
              <ShowDateTime />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const Shortcut = () => {
  const os = getOS()

  if (os === 'MacOS') return <IconCommand size={12} name='Command' />
  return <p className='text-xs'>Ctrl</p>
}

export default BottomSection
