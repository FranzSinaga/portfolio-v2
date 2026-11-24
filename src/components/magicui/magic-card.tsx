'use client'

import React from 'react'

import { cn } from '@/lib/utils'

interface MagicCardProps extends React.HTMLAttributes<HTMLDivElement> {
  gradientSize?: number
  gradientColor?: string
  gradientOpacity?: number
}

// Spotlight that follows the pointer: plain CSS variables, no animation library needed
export function MagicCard({ children, className, gradientSize = 200, gradientColor = '#262626', gradientOpacity = 0.8 }: MagicCardProps) {
  const off = `${-gradientSize}px`
  const setPos = (el: HTMLElement, x: string, y: string) => {
    el.style.setProperty('--mx', x)
    el.style.setProperty('--my', y)
  }

  return (
    <div
      onMouseMove={e => {
        const { left, top } = e.currentTarget.getBoundingClientRect()
        setPos(e.currentTarget, `${e.clientX - left}px`, `${e.clientY - top}px`)
      }}
      onMouseLeave={e => setPos(e.currentTarget, off, off)}
      style={{ '--mx': off, '--my': off } as React.CSSProperties}
      className={cn('group relative flex size-full overflow-hidden rounded-xl border bg-neutral-100 text-black dark:bg-neutral-900 dark:text-white', className)}
    >
      <div className='relative z-10 w-full'>{children}</div>
      <div
        className='pointer-events-none absolute -inset-px rounded-xl'
        style={{ background: `radial-gradient(${gradientSize}px circle at var(--mx) var(--my), ${gradientColor}, transparent 100%)`, opacity: gradientOpacity }}
      />
    </div>
  )
}
