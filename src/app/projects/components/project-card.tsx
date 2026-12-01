'use client'
import Image from 'next/image'

import { MagicCard } from '@/components/magicui/magic-card'
import { cn } from '@/lib'

interface ProjectCardProps {
  // imageLight: optional screenshot for the light theme; `image` is then shown in dark only
  data: { image: string; imageLight?: string; description: string; title: string; stacks: string[] }
}

export const ProjectCard = ({ data }: ProjectCardProps) => {
  return (
    <MagicCard className='bg-card text-card-foreground dark:bg-card dark:text-card-foreground rounded-2xl border p-3' gradientColor='hsl(12 81% 65% / 0.13)' gradientSize={260}>
      <div className='space-y-2'>
        <div className='bg-muted relative mb-3 aspect-7/3 overflow-hidden rounded-xl border'>
          {/* Theme swap in CSS, so there's no flash of the wrong screenshot; the hidden one isn't downloaded (lazy) */}
          {data.imageLight && (
            <Image
              src={data.imageLight}
              fill
              sizes='(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw'
              className='object-cover object-top dark:hidden'
              loading='lazy'
              alt={data.title}
            />
          )}
          <Image
            src={data.image}
            fill
            sizes='(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw'
            className={cn('object-cover object-top', data.imageLight && 'hidden dark:block')}
            loading='lazy'
            alt={data.title}
          />
        </div>
        <h4 className='px-1 font-bold'>{data.title}</h4>
        <div className='flex flex-wrap gap-1.5 px-1'>
          {data.stacks.map((stack, index) => (
            <p className='bg-muted text-muted-foreground rounded-full border px-2 py-0.5 font-mono text-[11px]' key={index}>
              {stack}
            </p>
          ))}
        </div>
        <p className='text-muted-foreground px-1 pb-1 text-sm leading-relaxed'>{data.description}</p>
      </div>
    </MagicCard>
  )
}
