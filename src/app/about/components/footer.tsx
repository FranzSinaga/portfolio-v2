'use client'

import BlurFade from '@/components/magicui/blur-fade'
import SocialList from '@/components/social'
import { GitHubContributions } from '@/components/github-contributions'

export const Footer = () => {
  return (
    <div className='flex flex-col items-center text-center'>
      <BlurFade inView delay={0.2} initialDelay={0.8} className='mb-16 w-full md:mb-20'>
        <GitHubContributions />
      </BlurFade>
      <BlurFade inView delay={0.4} initialDelay={1}>
        <h2 className='text-4xl font-extrabold md:text-6xl'>Get to know me!</h2>
      </BlurFade>
      <BlurFade inView delay={0.6} initialDelay={1.2} className='mt-3'>
        <h4 className='text-muted-foreground mx-auto max-w-xl font-normal'>Whether you have a question or just want to say hi, I’ll try my best to get back to you!</h4>
      </BlurFade>
      <BlurFade inView delay={0.8} initialDelay={1.4} className='mt-8'>
        <SocialList />
      </BlurFade>
    </div>
  )
}
