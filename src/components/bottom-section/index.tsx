import { useCommandMenuContext } from '@/context/command-menu-context'

import ShowDateTime from './date-time'
import { getOS } from '@/lib'
import { IconCommand, IconGitBranch, IconSearch } from '@tabler/icons-react'

// Status bar items are pills (the date stays plain); only the ones you can click get a hover state
// Same pill as the release version in the sidebar
const pill = 'bg-muted flex h-8 items-center gap-1.5 rounded-full border px-3'
const pillAction = `${pill} hover:text-foreground cursor-pointer transition-colors`

const BottomSection = () => {
  const { setIsOpen } = useCommandMenuContext()

  return (
    <div className='hidden w-full shrink-0 lg:block'>
      <div className='bg-content-background text-muted-foreground w-full border-t px-5 py-1.5 font-mono'>
        <div className='mx-auto flex max-w-300 flex-col-reverse items-center justify-between gap-y-1 lg:flex-row'>
          <div className={pill}>
            <span className='relative flex h-2 w-2'>
              <span className='bg-signal absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 motion-reduce:animate-none'></span>
              <span className='bg-signal relative inline-flex h-2 w-2 rounded-full'></span>
            </span>
            <p className='text-xs font-semibold'>All systems normal</p>
          </div>

          <div className='flex items-center justify-between gap-2'>
            {/* Command Menu */}
            <button type='button' className={pillAction} onClick={() => setIsOpen(true)}>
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

            <a target='_blank' rel='noopener noreferrer' href='https://github.com/FranzSinaga/portfolio-v2' className={pillAction}>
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
