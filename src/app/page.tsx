import BlurFade from '@/components/magicui/blur-fade'
import SocialList from '@/components/social'

export const metadata = {
  title: 'Franz | Home'
}

const Home = () => {
  return (
    <div className='relative flex h-dvh flex-col items-center justify-center overflow-hidden lg:h-full'>
      <div
        aria-hidden
        className='pointer-events-none absolute inset-0 bg-[radial-gradient(hsl(var(--foreground)/0.14)_1px,transparent_1px)] mask-[radial-gradient(520px_circle_at_center,white,transparent)] bg-size-[22px_22px]'
      />
      <div className='text-foreground relative flex flex-col'>
        <BlurFade inView>
          <p className='text-muted-foreground ml-1 text-lg md:text-xl'>
            Hello there <span className='wave'>👋</span>, I&apos;m
          </p>
        </BlurFade>
        <h1 className='name-sweep mt-2 text-[27vw] leading-[0.86] md:text-[clamp(3.5rem,11vw,9.5rem)]'>
          Franz
          <br />
          Sinaga
        </h1>
        <BlurFade inView delay={1.1}>
          <p className='mt-6 ml-1 max-w-md text-lg leading-snug md:text-xl'>
            <span className='font-semibold'>Software Engineer</span>{' '}
            <span className='text-muted-foreground'>in Indonesia, building enterprise web apps with React, Vue and TypeScript.</span>
          </p>
        </BlurFade>
        <BlurFade inView delay={1.25} className='mt-8 ml-1'>
          <SocialList />
        </BlurFade>
      </div>
    </div>
  )
}

export default Home
