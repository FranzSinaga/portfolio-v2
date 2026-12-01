'use client'
import { AsyncState } from '@/components/async-state'
import { duration, endOf, useWorkExperiences } from '@/components/work-experience'
import dayjs from 'dayjs'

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
  const isCurrent = !!role && (role.untilNow || !role.endDate)

  return (
    <div>
      <AsyncState isLoading={isLoading} error={!!error || !role} onRetry={() => mutate()} loader={<RoleSkeleton />}>
        {role && (
          <>
            <p className='max-w-[22ch] text-3xl leading-[1.1] font-bold tracking-tight text-balance md:text-5xl'>
              {role.position} at {role.organization}
            </p>
            <p className='text-muted-foreground mt-4 flex items-center gap-x-2.5'>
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
          </>
        )}
      </AsyncState>

      <dl className='mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t pt-6 lg:grid-cols-4'>
        {FACTS.map(f => (
          <div key={f.term}>
            <dt className='text-muted-foreground text-sm'>{f.term}</dt>
            <dd className='mt-1 font-semibold'>{f.value}</dd>
          </div>
        ))}
      </dl>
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
