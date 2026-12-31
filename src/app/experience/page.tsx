import type { Metadata } from 'next'
import { HeadingLink, PageHeading } from '@/components/page-heading'
import { WorkExperience } from '@/components/work-experience'
import { IconBrandLinkedin } from '@tabler/icons-react'

export const metadata: Metadata = {
  title: 'Work Experiences',
  description: 'Work history of Franz Sinaga, from government procurement and life insurance to banking, building web applications with React, Next.js and Vue.',
  alternates: { canonical: '/experience' }
}

const ExperiencePage = () => {
  return (
    <div className='mx-auto mt-5 max-w-300'>
      <PageHeading
        title='Work Experiences'
        intro="The companies I've worked for, from banking and life insurance to government procurement, and what I worked on at each one."
        action={
          <HeadingLink href='https://www.linkedin.com/in/franzsng/'>
            <IconBrandLinkedin size={18} aria-hidden />
            <span>
              <span className='max-sm:hidden'>More on </span>LinkedIn
            </span>
          </HeadingLink>
        }
      />
      <WorkExperience />
    </div>
  )
}

export default ExperiencePage
