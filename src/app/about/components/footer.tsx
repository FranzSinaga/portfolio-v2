'use client'
import { useRef } from 'react'
import { createTimeline, stagger } from 'animejs'

import SocialList from '@/components/social'
import { GitHubContributions } from '@/components/github-contributions'
import { ActivityReveal } from '@/components/section-reveals'
import { SplitWords } from '@/components/split-words'
import { useReveal } from '@/hooks'

export const Footer = () => {
  const ref = useRef<HTMLDivElement>(null)

  // The heading rises word by word, then the line under it and the contact buttons follow
  useReveal(ref, el =>
    createTimeline({ autoplay: false, defaults: { ease: 'outQuart' } })
      .add(el.querySelectorAll('.word'), { translateY: ['110%', '0%'], duration: 1000, delay: stagger(80), ease: 'outExpo' }, 0)
      .add(el.querySelector('h4')!, { opacity: [0, 1], translateY: [14, 0], duration: 700 }, 350)
      .add(el.querySelectorAll('.footer-social a'), { opacity: [0, 1], scale: [0.6, 1], duration: 700, delay: stagger(90), ease: 'outBack' }, 600)
  )

  return (
    <div className='flex flex-col items-center text-center'>
      <div className='mb-16 w-full md:mb-20'>
        <ActivityReveal>
          <GitHubContributions />
        </ActivityReveal>
      </div>
      <div ref={ref}>
        <h2 className='text-4xl font-extrabold md:text-6xl'>
          <SplitWords text='Get to know me!' />
        </h2>
        <h4 className='text-muted-foreground mx-auto mt-3 max-w-xl font-normal'>Whether you have a question or just want to say hi, I’ll try my best to get back to you!</h4>
        <div className='footer-social mt-8 flex justify-center'>
          <SocialList />
        </div>
      </div>
    </div>
  )
}
