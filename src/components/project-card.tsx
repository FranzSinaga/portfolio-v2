'use client'
import Image from 'next/image'

import { MagicCard } from '@/components/magicui/magic-card'
import { cn, type Project } from '@/lib'

interface ProjectCardProps {
  data: Project
  // Above the fold: load the screenshot right away (it's the page's LCP)
  eager?: boolean
}

export const ProjectCard = ({ data, eager }: ProjectCardProps) => {
  return (
    <MagicCard className='bg-card text-card-foreground dark:bg-card dark:text-card-foreground rounded-2xl border p-3' gradientColor='hsl(12 81% 65% / 0.13)' gradientSize={260}>
      <div className='space-y-2'>
        <div className='bg-muted relative mb-3 aspect-7/3 overflow-hidden rounded-xl border'>
          <ProjectImage data={data} eager={eager} sizes='(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw' />
        </div>
        <h4 className='px-1 font-bold'>{data.title}</h4>
        <ProjectStacks stacks={data.stacks} className='px-1' />
        <p className='text-muted-foreground px-1 pb-1 text-sm leading-relaxed'>{data.description}</p>
      </div>
    </MagicCard>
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
