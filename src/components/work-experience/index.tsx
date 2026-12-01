'use client'
import { RefObject, useEffect, useRef } from 'react'
import useSWR from 'swr'
import dayjs from 'dayjs'

import { cn, fetcher, PAYLOAD_API_URL } from '@/lib'
import { RichText } from '@/components/rich-text'
import BlurFade from '@/components/magicui/blur-fade'
import { AsyncState } from '@/components/async-state'
import { FranzWorkExperience } from '@/types/payload.types'

interface Res {
  docs: FranzWorkExperience[]
}

export const endOf = (e: FranzWorkExperience) => (e.untilNow || !e.endDate ? dayjs() : dayjs(e.endDate))
export const range = (e: FranzWorkExperience) => `${dayjs(e.startDate).format('MMM YYYY')} – ${e.untilNow || !e.endDate ? 'Present' : dayjs(e.endDate).format('MMM YYYY')}`

export const duration = (start: string, end: dayjs.Dayjs) => {
  const months = end.diff(dayjs(start), 'month') + 1
  const y = Math.floor(months / 12)
  const m = months % 12
  return [y && `${y} yr${y > 1 ? 's' : ''}`, m && `${m} mo${m > 1 ? 's' : ''}`].filter(Boolean).join(' ')
}

// Colours the timeline up to a reading line in the middle of the screen as you scroll.
// Listens in the capture phase so it works for both scroll containers: the content panel on desktop
// (Lenis) and the page on mobile. Writes styles directly once per frame, with no React re-renders.
const useTimelineProgress = (listRef: RefObject<HTMLOListElement | null>, count: number) => {
  useEffect(() => {
    const list = listRef.current
    if (!list || !count) return
    let frame = 0
    const update = (atBottom: boolean) => {
      // At the very bottom the last entries may never reach the middle, so fill everything
      const line = atBottom ? Infinity : window.innerHeight / 2
      list.querySelectorAll<HTMLElement>('[data-rail-fill]').forEach(fill => {
        const track = fill.parentElement!.getBoundingClientRect()
        fill.style.transform = `scaleY(${Math.min(1, Math.max(0, (line - track.top) / track.height))})`
      })
      list.querySelectorAll<HTMLElement>('[data-rail-dot]').forEach(dot => {
        const b = dot.getBoundingClientRect()
        dot.dataset.reached = String(line >= b.top + b.height / 2)
      })
    }
    const schedule = (atBottom = false) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => update(atBottom))
    }
    const onScroll = (e: Event) => {
      const target = e.target instanceof HTMLElement ? e.target : document.scrollingElement
      // Ignore other scrollers, such as a code block inside an entry
      if (!target || !target.contains(list)) return
      schedule(target.scrollTop + target.clientHeight >= target.scrollHeight - 4)
    }
    const onResize = () => schedule()
    schedule()
    window.addEventListener('scroll', onScroll, { capture: true, passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll, { capture: true })
      window.removeEventListener('resize', onResize)
    }
  }, [listRef, count])
}

// Shared by the experience page and the home overview, so they reuse one cached request
export const useWorkExperiences = () => {
  const swr = useSWR<Res>(`${PAYLOAD_API_URL}/api/franz-work-experience?depth=1`, fetcher, {
    revalidateIfStale: false,
    revalidateOnFocus: false,
    revalidateOnReconnect: false
  })
  // Newest first
  const docs = swr.data?.docs && [...swr.data.docs].sort((a, b) => dayjs(b.startDate).valueOf() - dayjs(a.startDate).valueOf())
  return { ...swr, docs }
}

export const WorkExperience = () => {
  const { docs, isLoading, error, mutate, isValidating } = useWorkExperiences()
  const listRef = useRef<HTMLOListElement>(null)
  useTimelineProgress(listRef, docs?.length ?? 0)

  return (
    <AsyncState isLoading={isLoading || isValidating} error={!!error || !docs?.length} onRetry={() => mutate()} loader={<ExperienceSkeleton />}>
      <ol ref={listRef} className='mt-8'>
        {docs?.map((item, idx, all) => {
          const isLast = idx === all.length - 1
          return (
            <li key={item.id} id={`exp-${item.id}`} className='grid scroll-mt-6 grid-cols-[1.5rem_1fr] gap-x-4 md:grid-cols-[12rem_1.5rem_1fr] md:gap-x-6'>
              {/* Dates: own column on desktop, above the title on mobile. Text reveals on scroll; the rail stays put */}
              <BlurFade inView className='text-muted-foreground col-start-2 pt-1 font-mono text-sm md:col-start-1 md:row-start-1 md:text-right'>
                <p className='text-foreground whitespace-nowrap'>{range(item)}</p>
                <p className='mt-0.5 text-xs'>{duration(item.startDate, endOf(item))}</p>
              </BlurFade>

              {/* Rail */}
              <div className='relative col-start-1 row-span-2 row-start-1 flex justify-center md:col-start-2'>
                {!isLast && (
                  <span aria-hidden className='bg-border absolute top-4 bottom-0 w-0.5'>
                    <span data-rail-fill className='bg-signal absolute inset-0 origin-top' style={{ transform: 'scaleY(0)' }} />
                  </span>
                )}
                <span
                  aria-hidden
                  data-rail-dot={idx === 0 ? undefined : ''}
                  className={cn(
                    'relative mt-1.5 size-3 rounded-full border-2',
                    idx === 0
                      ? 'bg-signal border-signal ring-signal/25 ring-4'
                      : 'bg-content-background border-muted-foreground/60 data-[reached=true]:border-signal transition-colors'
                  )}
                />
              </div>

              <BlurFade inView delay={0.08} className={cn('col-start-2 pt-2 md:col-start-3 md:row-start-1 md:pt-0', isLast ? 'pb-2' : 'pb-10')}>
                <h4 className='text-xl font-bold tracking-tight md:text-2xl'>{item.organization}</h4>
                <p className='text-muted-foreground mt-1'>
                  <span className='text-foreground font-semibold'>{item.position}</span>
                  {item.location && <span>, {item.location}</span>}
                </p>
                {item.description && (
                  <article className='text-muted-foreground mt-4 max-w-3xl space-y-3 leading-relaxed'>
                    <RichText content={item.description} />
                  </article>
                )}
              </BlurFade>
            </li>
          )
        })}
      </ol>
    </AsyncState>
  )
}

// Same shape as the loaded page: two timeline entries
const ExperienceSkeleton = () => (
  <div role='status' className='mt-8'>
    <span className='sr-only'>Loading work history</span>
    <div aria-hidden className='space-y-10'>
      {[0, 1].map(i => (
        <div key={i} className='grid grid-cols-[1.5rem_1fr] gap-x-4 md:grid-cols-[12rem_1.5rem_1fr] md:gap-x-6'>
          <div className='col-start-2 space-y-1.5 md:col-start-1 md:row-start-1 md:flex md:flex-col md:items-end'>
            <div className='shimmer h-4 w-36 rounded' />
            <div className='shimmer h-3 w-16 rounded' />
          </div>
          <div className='col-start-1 row-span-2 row-start-1 flex justify-center md:col-start-2'>
            <span className='border-muted-foreground/40 mt-1.5 size-3 rounded-full border-2' />
          </div>
          <div className='col-start-2 space-y-3 pt-2 md:col-start-3 md:row-start-1 md:pt-0'>
            <div className='shimmer h-6 w-60 max-w-full rounded-md' />
            <div className='shimmer h-4 w-48 rounded' />
            <div className='shimmer mt-5 h-4 w-full max-w-3xl rounded' />
            <div className='shimmer h-4 w-5/6 max-w-2xl rounded' />
          </div>
        </div>
      ))}
    </div>
  </div>
)
