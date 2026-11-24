import BlurFade from '@/components/magicui/blur-fade'
import { AboutMe, Footer, Stacks } from './components'

export const metadata = {
  title: 'Franz | About'
}

const AboutPage = () => {
  return (
    <div className='mt-5'>
      <div className='mx-auto max-w-300 space-y-10'>
        <BlurFade inView>
          <AboutMe />
        </BlurFade>

        <BlurFade inView>
          <Stacks />
        </BlurFade>
      </div>

      <BlurFade inView>
        <Footer />
      </BlurFade>
    </div>
  )
}

export default AboutPage
