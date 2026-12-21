import type { Metadata } from 'next'
import BlurFade from '@/components/magicui/blur-fade'
import { ProjectCard } from '@/components/project-card'
import { PROJECTS_LIST } from '@/lib'
import { IconArrowRight } from '@tabler/icons-react'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Projects by Franz Sinaga, including a self-hosted Payload headless CMS, a browser-based developer tools app and this portfolio.',
  alternates: { canonical: '/projects' }
}

const ProjectsPage = () => {
  return (
    <div className='mx-auto mt-5 max-w-300'>
      <BlurFade inView>
        <div className='flex items-end justify-between gap-4'>
          <h1 className='text-xl font-bold md:text-2xl'>Projects</h1>
          <a
            href='https://github.com/FranzSinaga'
            target='_BLANK'
            rel='noopener noreferrer'
            className='text-muted-foreground hover:text-foreground hover:border-signal flex w-max items-center gap-x-2 rounded-full border px-3 py-1 transition-colors'
          >
            See more in github <IconArrowRight name='ArrowRight' size={14} />
          </a>
        </div>
      </BlurFade>
      <div className='mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
        {PROJECTS_LIST.map((e, idx) => (
          <BlurFade key={idx} delay={0.25 + idx * 0.05} inView>
            <div className='w-full lg:h-full'>
              <ProjectCard data={e} eager={idx < 3} />
            </div>
          </BlurFade>
        ))}
      </div>
    </div>
  )
}

export default ProjectsPage
