import React from 'react'
import { IconInfoCircle } from '@tabler/icons-react'

import { Button } from '../ui/button'

interface Props {
  isLoading: boolean
  error: boolean
  onRetry: () => void
  children: React.ReactNode
  /** Skeleton shaped like the loaded content */
  loader: React.ReactNode
}

export const AsyncState = ({ isLoading, error, onRetry, children, loader }: Props) => {
  if (isLoading) return loader

  if (error)
    return (
      <div className='bg-muted flex items-center justify-between rounded-xl border p-3'>
        <div className='flex items-center gap-x-2'>
          <IconInfoCircle size={18} className='text-signal-ink' />
          <p className='text-foreground text-sm'>This section couldn&apos;t load. Check your connection and try again.</p>
        </div>
        <Button variant={'default'} size={'sm'} onClick={onRetry}>
          Try again
        </Button>
      </div>
    )

  return <>{children}</>
}
