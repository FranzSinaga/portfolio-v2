import type { Metadata } from 'next'
import { PageHeading } from '@/components/page-heading'
import { ProjectCard } from '@/components/project-card'
import { PROJECTS_LIST } from '@/lib'
import { IconArrowUpRight, IconBrandGithub } from '@tabler/icons-react'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Projects by Franz Sinaga, including a self-hosted Payload headless CMS, a browser-based developer tools app and this portfolio.',
  alternates: { canonical: '/projects' }
}

const ProjectsPage = () => {
  return (
    <div className='mx-auto mt-5 max-w-300'>
      <PageHeading
        title='Projects'
        intro="Products I've worked on with my teams and built on my own, from Indonesia's government e-catalog and a life insurance platform to developer tools and this site."
        action={
          <a
            href='https://github.com/FranzSinaga'
            target='_blank'
            rel='noopener noreferrer'
            className='group hover:border-signal hover:bg-accent flex h-10 w-max items-center gap-x-2 rounded-full border px-4 text-sm font-medium transition-colors'
          >
            <IconBrandGithub size={18} aria-hidden />
            More on GitHub
            <IconArrowUpRight
              size={16}
              aria-hidden
              className='text-muted-foreground group-hover:text-signal-ink transition motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5'
            />
          </a>
        }
      />
      <div className='mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
        {PROJECTS_LIST.map((e, idx) => (
          <ProjectCard key={e.title} data={e} eager={idx < 3} />
        ))}
      </div>
    </div>
  )
}

export default ProjectsPage
