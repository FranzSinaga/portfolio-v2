'use client'

import React, { useEffect, useRef } from 'react'
import { animate } from 'animejs'

import { motionMs } from '@/hooks'

interface BlurFadeProps {
  children: React.ReactNode
  className?: string
  duration?: number
  delay?: number
  yOffset?: number
  inView?: boolean
  inViewMargin?: string
  blur?: string
}

export default function BlurFade({ children, className, duration = 0.4, delay = 0, yOffset = 6, inView = false, inViewMargin = '-50px', blur = '6px' }: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const play = () =>
      animate(el, {
        opacity: [0, 1],
        filter: [`blur(${blur})`, 'blur(0px)'],
        translateY: [yOffset, -yOffset],
        delay: motionMs((0.04 + delay) * 1000),
        duration: motionMs(duration * 1000),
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
      { rootMargin: inViewMargin }
    )
    io.observe(el)
    return () => io.disconnect()
    // Plays once on mount / first time in view, like the old motion version
  }, [])

  return (
    <div ref={ref} className={className} style={{ opacity: 0, filter: `blur(${blur})`, transform: `translateY(${yOffset}px)` }}>
      {children}
    </div>
  )
}
