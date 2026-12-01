import BlurFade from '@/components/magicui/blur-fade'
import SocialList from '@/components/social'

export const AboutMe = () => {
  return (
    <div className='text-foreground space-y-8 md:rounded-2xl md:border md:p-10'>
      <h1 className='hidden'>About</h1>
      <BlurFade inView delay={0.2}>
        <p className='text-lg leading-relaxed'>
          I am a <span className='font-bold'>Software Engineer</span> based in Indonesia with over 5 years of experience building scalable, high-performance web applications.
          Experienced in developing modern applications using <span className='font-bold'>React, Next.js, Vue.js, and TypeScript</span>, with a strong focus on clean architecture,
          maintainability, and user experience.
          <br /> Currently, I work on Indonesia&apos;s national government procurement platform. Previously, I built enterprise-grade applications at one of the leading insurance
          companies in Indonesia and contributed to digital products at one of the largest banks in Indonesia. <br />I enjoy turning complex business requirements into reliable and
          intuitive software, while continuously exploring modern technologies, software architecture, performance optimization, and developer experience.
        </p>
      </BlurFade>
      <BlurFade inView delay={0.4}>
        <SocialList />
      </BlurFade>
    </div>
  )
}
