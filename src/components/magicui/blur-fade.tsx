'use client'

import React, { useEffect, useRef } from 'react'
import { animate } from 'animejs'

import { motionMs } from '@/hooks'

interface BlurFadeProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export default function BlurFade({ children, className, delay = 0 }: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    animate(el, {
      opacity: [0, 1],
      filter: ['blur(6px)', 'blur(0px)'],
      translateY: [6, -6],
      delay: motionMs((0.04 + delay) * 1000),
      duration: motionMs(400),
      ease: 'outQuad'
    })
    // Plays once on mount
  }, [])

  return (
    <div ref={ref} className={className} style={{ opacity: 0, filter: 'blur(6px)', transform: 'translateY(6px)' }}>
      {children}
    </div>
  )
}
