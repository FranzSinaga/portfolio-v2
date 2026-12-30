'use client'
import { useRef } from 'react'
import Image from 'next/image'
import { createTimeline, stagger } from 'animejs'

import { MagicCard } from '@/components/magicui/magic-card'
import { SplitWords } from '@/components/split-words'
import { useReveal } from '@/hooks'
import { cn, type Project } from '@/lib'

interface ProjectCardProps {
  data: Project
  // Above the fold: load the screenshot right away (it's the page's LCP)
  eager?: boolean
}

// Entrance: the card is dealt onto the grid, landing tilted and settling straight, while its screenshot eases back from a zoom.
// Then the title rises, the stack pills pop in one by one and the description follows.
export const ProjectCard = ({ data, eager }: ProjectCardProps) => {
  const ref = useRef<HTMLDivElement>(null)

  useReveal(ref, el => {
    // Cards in a row follow each other from left to right, tilting alternately. 0 while the page is still hidden and has no size.
    const column = Math.round((el.offsetLeft - (el.parentElement!.firstElementChild as HTMLElement).offsetLeft) / el.offsetWidth) || 0
    return createTimeline({ autoplay: false, delay: column * 120, defaults: { ease: 'outQuart' } })
      .add(el.firstElementChild!, { opacity: { from: 0, to: 1, duration: 400 }, translateY: [64, 0], rotate: [column % 2 ? 3 : -3, 0], duration: 1000, ease: 'outBack(1.4)' }, 0)
      .add(el.querySelectorAll('img'), { scale: [1.2, 1], duration: 1500 }, 0)
      .add(el.querySelectorAll('.word'), { translateY: ['110%', '0%'], duration: 900, delay: stagger(60), ease: 'outExpo' }, 350)
      .add(el.querySelectorAll('.card-stacks p'), { opacity: [0, 1], scale: [0.5, 1], duration: 500, delay: stagger(50), ease: 'outBack' }, 500)
      .add(el.querySelector('.card-description')!, { opacity: [0, 1], translateY: [12, 0], duration: 700 }, 650)
  })

  return (
    <div ref={ref}>
      <MagicCard className='bg-card text-card-foreground dark:bg-card dark:text-card-foreground rounded-2xl border p-3' gradientColor='hsl(12 81% 65% / 0.13)' gradientSize={260}>
        <div className='space-y-2'>
          <div className='bg-muted relative mb-3 aspect-7/3 overflow-hidden rounded-xl border'>
            <ProjectImage data={data} eager={eager} sizes='(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw' />
          </div>
          <h4 className='px-1 font-bold'>
            <SplitWords text={data.title} />
          </h4>
          <ProjectStacks stacks={data.stacks} className='card-stacks px-1' />
          <p className='card-description text-muted-foreground px-1 pb-1 text-sm leading-relaxed'>{data.description}</p>
        </div>
      </MagicCard>
    </div>
  )
}

// Screenshot(s) for a project; fills its positioned parent
export const ProjectImage = ({ data, sizes, eager }: { data: Project; sizes: string; eager?: boolean }) => (
  <>
    {/* Theme swap in CSS, so there's no flash of the wrong screenshot; the hidden one isn't downloaded (lazy) */}
    {data.imageLight && <Image src={data.imageLight} fill sizes={sizes} className='object-cover object-top dark:hidden' loading={eager ? 'eager' : 'lazy'} alt={data.title} />}
    <Image
      src={data.image}
      fill
      sizes={sizes}
      className={cn('object-cover object-top', data.imageLight && 'hidden dark:block')}
      loading={eager ? 'eager' : 'lazy'}
      alt={data.title}
    />
  </>
)

export const ProjectStacks = ({ stacks, className }: { stacks: string[]; className?: string }) => (
  <div className={cn('flex flex-wrap gap-1.5', className)}>
    {stacks.map((stack, index) => (
      <p className='bg-muted text-muted-foreground rounded-full border px-2 py-0.5 font-mono text-[11px]' key={index}>
        {stack}
      </p>
    ))}
  </div>
)
