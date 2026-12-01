'use client'

import React, { useEffect, useRef } from 'react'
import { animate } from 'animejs'

import { motionMs } from '@/hooks'

interface BlurFadeProps {
  children: React.ReactNode
  className?: string
  delay?: number
  // Used instead of `delay` when the element is already on screen at load, so it queues behind the content above it.
  // Elements that scroll into view later still use `delay`.
  initialDelay?: number
  inView?: boolean
}

export default function BlurFade({ children, className, delay = 0, initialDelay, inView = false }: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const play = (wait: number) =>
      animate(el, {
        opacity: [0, 1],
        filter: ['blur(6px)', 'blur(0px)'],
        translateY: [6, -6],
        delay: motionMs((0.04 + wait) * 1000),
        duration: motionMs(400),
        ease: 'outQuad'
      })
    if (!inView) {
      play(delay)
      return
    }
    // The observer's first callback reports what is visible right after mount
    let initial = true
    const io = new IntersectionObserver(
      ([entry]) => {
        const onLoad = initial
        initial = false
        if (!entry.isIntersecting) return
        play(onLoad ? (initialDelay ?? delay) : delay)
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
