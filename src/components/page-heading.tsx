'use client'
import { useRef } from 'react'
import { createTimeline, stagger } from 'animejs'

import { SplitWords } from '@/components/split-words'
import { useReveal } from '@/hooks'

interface PageHeadingProps {
  title: string
  intro: string
  // Sits to the right of the title, such as a link
  action?: React.ReactNode
}

// Entrance: the title rises word by word, the intro follows, then the action pops in
export const PageHeading = ({ title, intro, action }: PageHeadingProps) => {
  const ref = useRef<HTMLDivElement>(null)

  useReveal(ref, el => {
    const tl = createTimeline({ autoplay: false, defaults: { ease: 'outQuart' } })
      .add(el.querySelectorAll('.word'), { translateY: ['110%', '0%'], duration: 1000, delay: stagger(60), ease: 'outExpo' }, 0)
      .add(el.querySelector('.page-intro')!, { opacity: [0, 1], translateY: [10, 0], duration: 700 }, 150)
    if (action) tl.add(el.querySelector('.page-action')!, { opacity: [0, 1], scale: [0.8, 1], duration: 700, ease: 'outBack' }, 250)
    return tl
  })

  return (
    <div ref={ref}>
      <div className='flex items-center justify-between gap-4'>
        <h1 className='text-xl font-bold md:text-2xl'>
          <SplitWords text={title} />
        </h1>
        {action && <div className='page-action shrink-0'>{action}</div>}
      </div>
      <p className='page-intro text-muted-foreground mt-2 max-w-prose'>{intro}</p>
    </div>
  )
}
