import BlurFade from '@/components/magicui/blur-fade'
import { AboutMe, Footer, Stacks } from './components'

export const metadata = {
  title: 'Franz | About'
}

const AboutPage = () => {
  return (
    <div className='mx-auto mt-5 max-w-300 space-y-16 pb-10 md:space-y-20'>
      <BlurFade inView>
        <AboutMe />
      </BlurFade>

      <BlurFade inView>
        <Stacks />
      </BlurFade>

      <BlurFade inView>
        <Footer />
      </BlurFade>
    </div>
  )
}

export default AboutPage
