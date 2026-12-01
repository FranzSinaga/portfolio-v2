import BlurFade from '@/components/magicui/blur-fade'
import { ProjectCard } from './components'
import { IconArrowRight } from '@tabler/icons-react'

export const metadata = {
  title: 'Franz | Projects'
}

const projectList = [
  {
    image: '/projects/portfolio-v1.png',
    description: 'Portfolio website version 1 was created using Next.js and Flowbite UI components',
    title: 'Portfolio V1',
    stacks: ['Next.js', 'Tailwind CSS']
  },
  {
    image: '/projects/portfolio-v2.png',
    imageLight: '/projects/portfolio-v2-light.png',
    description: 'Portfolio website version 2 built with Next.js and Tailwind CSS, animated with anime.js, with a blog powered by Payload CMS',
    title: 'Portfolio V2',
    stacks: ['Next.js', 'Tailwind CSS', 'anime.js', 'Payload CMS']
  },
  {
    image: '/projects/payload-cms.png',
    description:
      'Fully customized, self-hosted Payload 3 headless CMS that serves content for multiple independent sites, with a customized admin panel, Lexical rich-text blocks, and Postgres migrations',
    title: 'Payload Headless CMS',
    stacks: ['Payload CMS', 'Next.js', 'PostgreSQL', 'Docker']
  },
  {
    image: '/projects/project-covid.jpg',
    description: 'Build a website to display the number of corona virus cases that occurred in Indonesia',
    title: 'Indonesia Covid Data',
    stacks: ['React.js', 'Bootstrap', 'Rest API']
  },
  {
    image: '/projects/simple-todo-list.png',
    description: 'Building a simple Todo web app to organize the activities you want to do',
    title: 'Simple Todo List',
    stacks: ['React.js', 'Redux', 'Tailwind CSS']
  },
  {
    image: '/projects/portfolio-margaretta.png',
    description: 'Building high performance and great user experience portofolio for client using shadcn/ui and Magic UI components',
    title: 'Web Portfolio',
    stacks: ['Remix', 'Tailwind CSS']
  }
]

const ProjectsPage = () => {
  return (
    <div className='mx-auto mt-5 max-w-300'>
      <BlurFade inView>
        <div className='flex items-end justify-between gap-4'>
          <h3 className='font-bold'>Projects</h3>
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
        {projectList.map((e, idx) => (
          <BlurFade key={idx} delay={0.25 + idx * 0.05} inView>
            <div className='w-full lg:h-full'>
              <ProjectCard data={e} />
            </div>
          </BlurFade>
        ))}
      </div>
    </div>
  )
}

export default ProjectsPage
