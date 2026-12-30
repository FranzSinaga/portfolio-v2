'use client'
import { useRef } from 'react'
import { createTimeline, stagger } from 'animejs'
import dayjs from 'dayjs'

import { AsyncState } from '@/components/async-state'
import { SplitWords } from '@/components/split-words'
import { duration, endOf, useWorkExperiences } from '@/components/work-experience'
import { useReveal } from '@/hooks'
import { FranzWorkExperience } from '@/types/payload.types'

const FACTS = [
  { term: 'Experience', value: '5+ years' },
  { term: 'Based in', value: 'Indonesia' },
  { term: 'Industries', value: 'Government, insurance, banking' },
  { term: 'Core stack', value: 'React, Next.js, Vue, TypeScript' }
]

// Latest role from the CMS (same cached request as the experience page), set large, with the basics under it
export const Now = () => {
  const { docs, isLoading, error, mutate } = useWorkExperiences()
  const role = docs?.[0]
  const facts = useRef<HTMLDListElement>(null)

  // The facts' rule draws, then each fact rises in turn
  useReveal(facts, el =>
    createTimeline({ autoplay: false, defaults: { ease: 'outQuart' } })
      .add(el.querySelector('.facts-rule')!, { scaleX: [0, 1], duration: 1000, ease: 'inOutQuart' }, 0)
      .add(el.querySelectorAll('.fact'), { opacity: [0, 1], translateY: [14, 0], duration: 700, delay: stagger(90) }, 300)
  )

  return (
    <div>
      <AsyncState isLoading={isLoading} error={!!error || !role} onRetry={() => mutate()} loader={<RoleSkeleton />}>
        {role && <CurrentRole role={role} />}
      </AsyncState>

      <dl ref={facts} className='relative mt-10 grid grid-cols-2 gap-x-6 gap-y-6 pt-6 lg:grid-cols-4'>
        <span aria-hidden className='facts-rule bg-border absolute inset-x-0 top-0 h-px origin-left' />
        {FACTS.map(f => (
          <div key={f.term} className='fact'>
            <dt className='text-muted-foreground text-sm'>{f.term}</dt>
            <dd className='mt-1 font-semibold'>{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

// The role sentence rises word by word once the CMS answers, then the "since" line fades in under it
const CurrentRole = ({ role }: { role: FranzWorkExperience }) => {
  const ref = useRef<HTMLDivElement>(null)
  const isCurrent = role.untilNow || !role.endDate

  useReveal(ref, el =>
    createTimeline({ autoplay: false, defaults: { ease: 'outExpo' } })
      .add(el.querySelectorAll('.word'), { translateY: ['110%', '0%'], duration: 1000, delay: stagger(45) }, 0)
      .add(el.querySelector('.role-since')!, { opacity: [0, 1], duration: 600, ease: 'outQuart' }, '-=500')
  )

  return (
    <div ref={ref}>
      <p className='max-w-[22ch] text-3xl leading-[1.1] font-bold tracking-tight text-balance md:text-5xl'>
        <SplitWords text={`${role.position} at ${role.organization}`} />
      </p>
      <p className='role-since text-muted-foreground mt-4 flex items-center gap-x-2.5'>
        {isCurrent && (
          <span aria-hidden className='relative flex size-2 shrink-0'>
            <span className='bg-signal absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:animate-none' />
            <span className='bg-signal relative inline-flex size-2 rounded-full' />
          </span>
        )}
        <span>
          {isCurrent ? 'Since' : 'Until'} {dayjs(isCurrent ? role.startDate : role.endDate).format('MMMM YYYY')}, {duration(role.startDate, endOf(role))}
          {role.location && ` in ${role.location}`}
        </span>
      </p>
    </div>
  )
}

const RoleSkeleton = () => (
  <div role='status'>
    <span className='sr-only'>Loading current role</span>
    <div aria-hidden>
      <div className='shimmer h-9 w-3/4 rounded-md md:h-12' />
      <div className='shimmer mt-3 h-9 w-1/2 rounded-md md:h-12' />
      <div className='shimmer mt-5 h-4 w-64 rounded' />
    </div>
  </div>
)
