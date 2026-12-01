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

      {/* On load, reveal top to bottom: the About card's own items finish at ~0.4s */}
      <BlurFade inView initialDelay={0.6}>
        <Stacks />
      </BlurFade>

      {/* Footer items animate individually (see footer.tsx) */}
      <Footer />
    </div>
  )
}

export default AboutPage
