import type { Metadata } from 'next'
import BlurFade from '@/components/magicui/blur-fade'
import { WorkExperience } from '@/components/work-experience'

export const metadata: Metadata = {
  title: 'Work Experiences',
  description: 'Work history of Franz Sinaga, from government procurement and life insurance to banking, building web applications with React, Next.js and Vue.',
  alternates: { canonical: '/experience' }
}

const ExperiencePage = () => {
  return (
    <div className='mx-auto mt-5 max-w-300'>
      <BlurFade inView>
        <h1 className='text-xl font-bold md:text-2xl'>Work Experiences</h1>
      </BlurFade>
      <BlurFade inView delay={0.2}>
        <WorkExperience />
      </BlurFade>
    </div>
  )
}

export default ExperiencePage
