import type { Metadata } from 'next'
import Link from 'next/link'
import { IconArrowDown } from '@tabler/icons-react'

import BlurFade from '@/components/magicui/blur-fade'
import SocialList from '@/components/social'
import { ProjectImage, ProjectStacks } from '@/components/project-card'
import { StackGrid } from '@/components/stack-grid'
import { GitHubContributions } from '@/components/github-contributions'
import { JsonLd } from '@/components/json-ld'
import { PROJECTS_LIST, SITE_DESCRIPTION, SITE_NAME, SITE_URL, SOCIAL_LINKS } from '@/lib'

import { Now } from './components/overview'

export const metadata: Metadata = {
  title: { absolute: `${SITE_NAME} | Software Engineer` },
  alternates: { canonical: '/' }
}

const Home = () => {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: SITE_NAME,
          url: SITE_URL,
          jobTitle: 'Software Engineer',
          description: SITE_DESCRIPTION,
          address: { '@type': 'PostalAddress', addressCountry: 'ID' },
          knowsAbout: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'Go'],
          sameAs: SOCIAL_LINKS
        }}
      />
      <div className='relative flex h-dvh flex-col items-center justify-center overflow-hidden pb-20 lg:h-full'>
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
          <h1 className='name-sweep mt-2 text-[27vw] leading-[0.86] md:text-[clamp(3rem,9.5vw,8rem)]'>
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
        <BlurFade inView delay={1.4} className='absolute bottom-6 left-1/2 -translate-x-1/2'>
          <a href='#overview' aria-label='Scroll to overview' className='text-muted-foreground hover:text-signal block p-2 transition-colors'>
            <IconArrowDown size={22} className='motion-safe:animate-bounce' />
          </a>
        </BlurFade>
      </div>

      {/* Below the hero: one row per topic, heading on the left (sticky on desktop) and content on the right */}
      <div id='overview' className='mx-auto max-w-300 pb-6'>
        <Row title='Now' description='Where I work and the basics.' link={{ href: '/experience', label: 'Work history' }}>
          <Now />
        </Row>

        <Row title='Selected work' description="Products I've built at work and on my own." link={{ href: '/projects', label: 'All projects' }}>
          <ul className='space-y-10'>
            {PROJECTS_LIST.filter(p => p.featured).map(p => (
              <li key={p.title} className='grid gap-x-6 gap-y-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]'>
                <div className='bg-muted relative aspect-7/3 overflow-hidden rounded-xl border'>
                  <ProjectImage data={p} sizes='(min-width: 1024px) 25vw, (min-width: 640px) 40vw, 100vw' />
                </div>
                <div>
                  <h4 className='text-xl font-bold tracking-tight'>{p.title}</h4>
                  <p className='text-muted-foreground mt-1.5 max-w-prose text-sm leading-relaxed'>{p.description}</p>
                  <ProjectStacks stacks={p.stacks} className='mt-3' />
                </div>
              </li>
            ))}
          </ul>
        </Row>

        <Row title='Stack' description='Things I use all the time.' link={{ href: '/about', label: 'About me' }}>
          <StackGrid />
        </Row>

        <Row title='Activity' description='My GitHub contributions over the past year.' link={{ href: 'https://github.com/FranzSinaga', label: 'GitHub profile', external: true }}>
          <GitHubContributions compact className='' />
        </Row>
      </div>
    </>
  )
}

interface RowProps {
  title: string
  description: string
  link: { href: string; label: string; external?: boolean }
  children: React.ReactNode
}

const Row = ({ title, description, link, children }: RowProps) => (
  <BlurFade inView>
    <section className='grid gap-y-8 border-t py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] md:gap-x-10 md:py-16'>
      <div className='md:sticky md:top-8 md:self-start'>
        <h3 className='font-bold'>{title}</h3>
        <p className='text-muted-foreground mt-1 max-w-52'>{description}</p>
        <Link
          href={link.href}
          {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
          className='decoration-signal/50 hover:decoration-signal mt-4 inline-block text-sm font-semibold underline underline-offset-4 transition-colors'
        >
          {link.label}
        </Link>
      </div>
      <div className='min-w-0'>{children}</div>
    </section>
  </BlurFade>
)

export default Home
