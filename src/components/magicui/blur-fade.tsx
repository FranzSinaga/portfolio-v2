'use client'

import React, { useEffect, useRef } from 'react'
import { animate } from 'animejs'

import { motionMs } from '@/hooks'

interface BlurFadeProps {
  children: React.ReactNode
  className?: string
  delay?: number
  inView?: boolean
}

export default function BlurFade({ children, className, delay = 0, inView = false }: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const play = () =>
      animate(el, {
        opacity: [0, 1],
        filter: ['blur(6px)', 'blur(0px)'],
        translateY: [6, -6],
        delay: motionMs((0.04 + delay) * 1000),
        duration: motionMs(400),
        ease: 'outQuad'
      })
    if (!inView) {
      play()
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        play()
        io.disconnect()
      },
      { rootMargin: '-50px' }
    )
    io.observe(el)
    return () => io.disconnect()
    // Plays once on mount / first time in view, like the old motion version
  }, [])

  return (
    <div ref={ref} className={className} style={{ opacity: 0, filter: 'blur(6px)', transform: 'translateY(6px)' }}>
      {children}
    </div>
  )
}
