'use client'
import { useRef } from 'react'
import { createTimeline, stagger } from 'animejs'

import { ProjectImage, ProjectStacks } from '@/components/project-card'
import { useReveal } from '@/hooks'
import { PROJECTS_LIST, type Project } from '@/lib'

export const SelectedWork = () => (
  <ul className='space-y-10'>
    {PROJECTS_LIST.filter(p => p.featured).map(p => (
      <WorkRow key={p.title} project={p} />
    ))}
  </ul>
)

// The screenshot opens like a curtain from the left while the image settles from a slight zoom, then the text follows
const WorkRow = ({ project }: { project: Project }) => {
  const ref = useRef<HTMLLIElement>(null)

  useReveal(ref, el =>
    createTimeline({ autoplay: false, defaults: { ease: 'outQuart' } })
      .add(el.querySelector('.work-shot')!, { clipPath: ['inset(0% 100% 0% 0% round 0.75rem)', 'inset(0% 0% 0% 0% round 0.75rem)'], duration: 1000, ease: 'inOutQuart' }, 0)
      .add(el.querySelectorAll('.work-shot img'), { scale: [1.15, 1], duration: 1500 }, 0)
      .add(el.querySelectorAll('.work-text > *'), { opacity: [0, 1], translateY: [16, 0], duration: 700, delay: stagger(90) }, 350)
  )

  return (
    <li ref={ref} className='grid gap-x-6 gap-y-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]'>
      <div className='work-shot bg-muted relative aspect-7/3 overflow-hidden rounded-xl border'>
        <ProjectImage data={project} sizes='(min-width: 1024px) 25vw, (min-width: 640px) 40vw, 100vw' />
      </div>
      <div className='work-text'>
        <h4 className='text-xl font-bold tracking-tight'>{project.title}</h4>
        <p className='text-muted-foreground mt-1.5 max-w-prose text-sm leading-relaxed'>{project.description}</p>
        <ProjectStacks stacks={project.stacks} className='mt-3' />
      </div>
    </li>
  )
}
