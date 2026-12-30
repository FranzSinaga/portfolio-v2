'use client'
import { useRef } from 'react'
import { createTimeline, stagger } from 'animejs'

import SocialList from '@/components/social'
import { useReveal } from '@/hooks'

// Entrance: the paragraphs rise one after another, then the contact buttons pop in
export const AboutMe = () => {
  const ref = useRef<HTMLDivElement>(null)

  useReveal(ref, el =>
    createTimeline({ autoplay: false, defaults: { ease: 'outQuart' } })
      .add(el.querySelectorAll('.about-text > span'), { opacity: [0, 1], translateY: [20, 0], duration: 900, delay: stagger(140) }, 0)
      .add(el.querySelectorAll('.about-social a'), { opacity: [0, 1], scale: [0.6, 1], duration: 700, delay: stagger(90), ease: 'outBack' }, 500)
  )

  return (
    <div ref={ref} className='text-foreground space-y-8 md:rounded-2xl md:border md:p-10'>
      <h1 className='hidden'>About</h1>
      <p className='about-text text-lg leading-relaxed *:block'>
        <span>
          I am a <b>Software Engineer</b> based in Indonesia with over 5 years of experience building scalable, high-performance web applications. Experienced in developing modern
          applications using <b>React, Next.js, Vue.js, and TypeScript</b>, with a strong focus on clean architecture, maintainability, and user experience.
        </span>{' '}
        <span>
          Currently, I work on Indonesia&apos;s national government procurement platform. Previously, I built enterprise-grade applications at one of the leading insurance
          companies in Indonesia and contributed to digital products at one of the largest banks in Indonesia.
        </span>{' '}
        <span>
          I enjoy turning complex business requirements into reliable and intuitive software, while continuously exploring modern technologies, software architecture, performance
          optimization, and developer experience.
        </span>
      </p>
      <div className='about-social'>
        <SocialList />
      </div>
    </div>
  )
}
