import type { Metadata } from 'next'
import { PageHeading } from '@/components/page-heading'
import { WorkExperience } from '@/components/work-experience'

export const metadata: Metadata = {
  title: 'Work Experiences',
  description: 'Work history of Franz Sinaga, from government procurement and life insurance to banking, building web applications with React, Next.js and Vue.',
  alternates: { canonical: '/experience' }
}

const ExperiencePage = () => {
  return (
    <div className='mx-auto mt-5 max-w-300'>
      <PageHeading title='Work Experiences' intro="The companies I've worked for, from banking and life insurance to government procurement, and what I worked on at each one." />
      <WorkExperience />
    </div>
  )
}

export default ExperiencePage
