import BlurFade from '@/components/magicui/blur-fade'
import { WorkExperience } from '@/components/work-experience'

export const metadata = {
  title: 'Franz | Work Experiences'
}

const ExperiencePage = () => {
  return (
    <div className='mx-auto mt-5 max-w-300'>
      <BlurFade inView>
        <h3 className='font-bold'>Work Experiences</h3>
      </BlurFade>
      <BlurFade inView delay={0.2}>
        <WorkExperience />
      </BlurFade>
    </div>
  )
}

export default ExperiencePage
