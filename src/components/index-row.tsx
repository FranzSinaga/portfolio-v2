'use client'
import { useRef } from 'react'
import Link from 'next/link'
import { createTimeline, stagger } from 'animejs'

import { useReveal } from '@/hooks'

interface IndexRowProps {
  title: string
  description: React.ReactNode
  link?: { href: string; label: string; external?: boolean }
  children: React.ReactNode
}

// One topic per row: heading on the left (sticky on desktop), content on the right. Used by the home overview and the design system page.
// Entrance: the top rule draws left to right, then the heading follows it. The content brings its own entrance.
export const IndexRow = ({ title, description, link, children }: IndexRowProps) => {
  const ref = useRef<HTMLElement>(null)

  useReveal(ref, el =>
    createTimeline({ autoplay: false, defaults: { ease: 'outQuart' } })
      .add(el.querySelector('.row-rule')!, { scaleX: [0, 1], duration: 1100, ease: 'inOutQuart' }, 0)
      .add(el.querySelectorAll('.row-heading > *'), { opacity: [0, 1], translateX: [-16, 0], duration: 700, delay: stagger(80) }, 250)
  )

  return (
    <section ref={ref} className='relative grid gap-y-8 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] md:gap-x-10 md:py-16'>
      <span aria-hidden className='row-rule bg-border absolute inset-x-0 top-0 h-px origin-left' />
      <div className='row-heading md:sticky md:top-8 md:self-start'>
        <h3 className='font-bold'>{title}</h3>
        <p className='text-muted-foreground mt-1 max-w-52'>{description}</p>
        {link && (
          <Link
            href={link.href}
            {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
            className='decoration-signal/50 hover:decoration-signal mt-4 inline-block text-sm font-semibold underline underline-offset-4 transition-colors'
          >
            {link.label}
          </Link>
        )}
      </div>
      <div className='min-w-0'>{children}</div>
    </section>
  )
}
