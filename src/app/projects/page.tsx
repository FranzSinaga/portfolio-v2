import type { Metadata } from 'next'
import { HeadingLink, PageHeading } from '@/components/page-heading'
import { ProjectCard } from '@/components/project-card'
import { PROJECTS_LIST } from '@/lib'
import { IconBrandGithub } from '@tabler/icons-react'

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
          <HeadingLink href='https://github.com/FranzSinaga'>
            <IconBrandGithub size={18} aria-hidden />
            More on GitHub
          </HeadingLink>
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
