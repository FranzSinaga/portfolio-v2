import type { Metadata } from 'next'

import { StackGrid } from '@/components/stack-grid'
import { GitHubContributions } from '@/components/github-contributions'
import { JsonLd } from '@/components/json-ld'
import { IndexRow } from '@/components/index-row'
import { ActivityReveal, StackReveal } from '@/components/section-reveals'
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, SOCIAL_LINKS } from '@/lib'

import { Hero } from './components/hero'
import { SelectedWork } from './components/selected-work'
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
      <Hero />

      {/* Below the hero: one row per topic, heading on the left (sticky on desktop) and content on the right */}
      <div id='overview' className='mx-auto max-w-300 pb-6'>
        <IndexRow title='Now' description='Where I work and the basics.' link={{ href: '/experience', label: 'Work history' }}>
          <Now />
        </IndexRow>

        <IndexRow title='Selected work' description="Products I've built at work and on my own." link={{ href: '/projects', label: 'All projects' }}>
          <SelectedWork />
        </IndexRow>

        <IndexRow title='Stack' description='Things I use all the time.' link={{ href: '/about', label: 'About me' }}>
          <StackReveal>
            <StackGrid />
          </StackReveal>
        </IndexRow>

        <IndexRow
          title='Activity'
          description='My GitHub contributions over the past year.'
          link={{ href: 'https://github.com/FranzSinaga', label: 'GitHub profile', external: true }}
        >
          <ActivityReveal>
            <GitHubContributions compact className='' />
          </ActivityReveal>
        </IndexRow>
      </div>
    </>
  )
}

export default Home
