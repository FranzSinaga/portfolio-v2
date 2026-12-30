import type { Metadata } from 'next'
import { IconPlus } from '@tabler/icons-react'

import { IndexRow } from '@/components/index-row'
import { PageHeading } from '@/components/page-heading'
import { SplitWords } from '@/components/split-words'
import { Button } from '@/components/ui/button'

import { Reveal } from './components/reveal'
import { WeightSpecimen } from './components/weight-specimen'

export const metadata: Metadata = {
  title: 'Design System',
  description: 'The type, colors, components and motion this site is built with, rendered with its real design tokens.',
  alternates: { canonical: '/design-system' }
}

// Sizes come from the base styles in globals.css (mobile, then md and up)
const TYPE_SCALE = [
  { name: 'Display', size: '48 to 128px, fluid', className: 'text-5xl md:text-7xl font-extrabold tracking-tight', sample: 'Franz' },
  { name: 'Heading 1', size: '36 / 60px', className: 'text-4xl md:text-6xl font-bold tracking-tight', sample: 'Selected work' },
  { name: 'Heading 2', size: '24 / 36px', className: 'text-2xl md:text-4xl font-bold tracking-tight', sample: 'Frontend Engineer' },
  { name: 'Heading 3', size: '20 / 24px', className: 'text-xl md:text-2xl font-bold tracking-tight', sample: 'Things I use all the time' },
  { name: 'Heading 4', size: '18 / 20px', className: 'text-lg md:text-xl font-bold tracking-tight', sample: 'POLARIS by MSIG Life' },
  { name: 'Body', size: '16px', className: 'text-base', sample: 'I build web applications with React, Next.js, Vue and TypeScript.' },
  { name: 'Small', size: '14px', className: 'text-sm', sample: 'Links, buttons and secondary descriptions.' },
  { name: 'Caption', size: '12px', className: 'text-xs', sample: 'Project stacks and metadata.' },
  { name: 'Micro', size: '10px', className: 'text-xxs', sample: 'Shell chrome and the status bar.' }
]

const WEIGHTS = [
  { term: 'Body', value: '400' },
  { term: 'Labels', value: '600' },
  { term: 'Headings', value: '700' },
  { term: 'Display', value: '800' }
]

// Hex values are the HSL tokens in globals.css, converted
const COLORS = [
  { name: 'Shell', token: '--background', role: 'Behind the framed panel', light: '#D9E2DD', dark: '#0E0E10' },
  { name: 'Panel', token: '--content-background', role: 'The page itself', light: '#F5F7F3', dark: '#161618' },
  { name: 'Ink', token: '--foreground', role: 'Text and primary buttons', light: '#0F241E', dark: '#EDEDED' },
  { name: 'Muted ink', token: '--muted-foreground', role: 'Descriptions and secondary text', light: '#50685F', dark: '#9B9BA1' },
  { name: 'Fill', token: '--muted', role: 'Skeletons, active nav and image wells', light: '#E8EEE9', dark: '#202022' },
  { name: 'Hairline', token: '--border', role: 'Borders, dividers and inputs', light: '#BDCBC4', dark: '#29292E' },
  { name: 'Coral', token: '--signal', role: 'The only accent: active nav, links, status, selection', light: '#EE7A5D', dark: '#EE7A5D' },
  { name: 'Coral ink', token: '--signal-ink', role: 'Coral as text and focus ring on light', light: '#A2402A', dark: '#EE7A5D' },
  { name: 'Danger', token: '--destructive', role: 'Destructive actions only', light: '#C32D22', dark: '#E05B52' }
]

const RADII = [
  { name: 'Full', value: 'Pills and status dots', className: 'rounded-full' },
  { name: '12px', value: 'Images and project cards', className: 'rounded-xl' },
  { name: '10px', value: 'Panels and large surfaces', className: 'rounded-lg' },
  { name: '8px', value: 'Buttons and inputs', className: 'rounded-md' }
]

const MOTION = [
  { term: 'Intro', value: 'About 2s, once per full load: the cursor blinks, the name rises, the panel lifts.' },
  { term: 'Home name', value: 'Each letter sweeps from weight 200 to 800 in turn, then thins and turns coral near the pointer. The subtitle does the same.' },
  { term: 'Home wave', value: 'The 👋 sends a coral ring through the dot grid, the name, the subtitle and the buttons. Click or tap the hero for another.' },
  { term: 'Index rows', value: 'Once per row: the top rule draws left to right, the heading follows, then the content plays its own entrance.' },
  { term: 'Page titles', value: 'The title rises word by word, then the line under it fades in.' },
  { term: 'Menu', value: '350ms outCubic slide of the active highlight between items.' },
  { term: 'Theme switch', value: 'A circular reveal from the switch.' }
]

const DesignSystemPage = () => {
  return (
    <div className='mx-auto mt-5 max-w-300 pb-6'>
      <PageHeading
        title='Design system'
        intro='The type, colors and components this site is built with. Everything below uses the real tokens, so switch the theme to see both versions.'
      />
      <div className='mt-12 mb-16 md:mt-16 md:mb-20'>
        <WeightSpecimen />
      </div>

      <IndexRow title='Type' description='One variable family, Bricolage Grotesque, for everything you read.'>
        <dl className='divide-y border-b'>
          {TYPE_SCALE.map(t => (
            <Reveal effect='sample' key={t.name} className='grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[8rem_minmax(0,1fr)] sm:items-baseline'>
              <dt className='text-sm'>
                <span className='font-semibold'>{t.name}</span>
                <span className='text-muted-foreground block tabular-nums'>{t.size}</span>
              </dt>
              <dd className={`${t.className} min-w-0 break-words`}>
                <SplitWords text={t.sample} />
              </dd>
            </Reveal>
          ))}
        </dl>
        <Reveal as='dl' effect='weights' className='mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4'>
          {WEIGHTS.map(w => (
            <div key={w.term}>
              <dt className='text-muted-foreground text-sm'>{w.term}</dt>
              <dd className='mt-1 text-2xl tabular-nums' style={{ fontWeight: Number(w.value) }}>
                {w.value}
              </dd>
            </div>
          ))}
        </Reveal>
        <p className='text-muted-foreground mt-10 max-w-prose text-sm'>
          <b>Geist Mono</b> appears only in the shell chrome: the menu and the status bar. <span className='font-mono text-xs'>Like this.</span>
        </p>
      </IndexRow>

      <IndexRow title='Color' description='Sage and ink in light, neutral near-black in dark, with coral as the single accent.'>
        <ul className='grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3'>
          {COLORS.map(c => (
            <Reveal as='li' effect='swatch' key={c.token}>
              <div className='swatch flex h-20 overflow-hidden rounded-lg border'>
                <span className='flex-1 origin-left' style={{ background: c.light }} />
                <span className='flex-1 origin-right' style={{ background: c.dark }} />
              </div>
              <p className='mt-3 font-semibold'>{c.name}</p>
              <p className='text-muted-foreground text-sm'>{c.role}</p>
              <p className='text-muted-foreground mt-2 text-sm tabular-nums'>
                Light {c.light}, dark {c.dark}
              </p>
              <code className='text-muted-foreground mt-1 block font-mono text-xs'>{c.token}</code>
            </Reveal>
          ))}
        </ul>
      </IndexRow>

      <IndexRow title='Components' description='shadcn/ui primitives, styled with the tokens above.'>
        <div className='space-y-12'>
          <div>
            <h4 className='text-base font-semibold md:text-base'>Buttons</h4>
            <Reveal effect='pop' className='mt-4 flex flex-wrap gap-3'>
              <Button>Save changes</Button>
              <Button variant='secondary'>Cancel</Button>
              <Button variant='outline'>View source</Button>
              <Button variant='ghost'>Skip</Button>
              <Button variant='link'>Read more</Button>
              <Button variant='destructive'>Delete post</Button>
            </Reveal>
            <Reveal effect='pop' className='mt-4 flex flex-wrap items-center gap-3'>
              <Button size='lg'>Large</Button>
              <Button>Default</Button>
              <Button size='sm'>Small</Button>
              <Button size='xs'>Extra small</Button>
              <Button size='icon' aria-label='Add'>
                <IconPlus />
              </Button>
            </Reveal>
            <p className='text-muted-foreground mt-4 text-sm'>Press Tab to move through them: focus is a 2px coral ring, offset by 2px.</p>
          </div>

          <Reveal effect='rise' className='grid gap-12 sm:grid-cols-3'>
            <div>
              <h4 className='text-base font-semibold md:text-base'>Link</h4>
              <a href='/experience' className='decoration-signal/50 hover:decoration-signal mt-4 inline-block font-semibold underline underline-offset-4 transition-colors'>
                Work history
              </a>
            </div>
            <div>
              <h4 className='text-base font-semibold md:text-base'>Status</h4>
              <p className='text-muted-foreground mt-4 flex items-center gap-x-2.5 text-sm'>
                <span aria-hidden className='relative flex size-2 shrink-0'>
                  <span className='bg-signal absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:animate-none' />
                  <span className='bg-signal relative inline-flex size-2 rounded-full' />
                </span>
                Since July 2026
              </p>
            </div>
            <div>
              <h4 className='text-base font-semibold md:text-base'>Loading</h4>
              <div role='status' className='mt-4 space-y-2'>
                <span className='sr-only'>Loading example</span>
                <div aria-hidden className='shimmer h-4 w-full rounded' />
                <div aria-hidden className='shimmer h-4 w-2/3 rounded' />
              </div>
            </div>
          </Reveal>
        </div>
      </IndexRow>

      <IndexRow title='Shape and motion' description='Soft corners and a few deliberate movements. All motion turns off with reduced motion.'>
        <Reveal as='ul' effect='pop' className='grid grid-cols-2 gap-6 sm:grid-cols-4'>
          {RADII.map(r => (
            <li key={r.name}>
              <div className={`bg-muted aspect-square w-full max-w-24 border ${r.className}`} />
              <p className='mt-3 font-semibold'>{r.name}</p>
              <p className='text-muted-foreground text-sm'>{r.value}</p>
            </li>
          ))}
        </Reveal>
        <Reveal as='dl' effect='rise' className='mt-12 divide-y border-y'>
          {MOTION.map(m => (
            <div key={m.term} className='grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[8rem_minmax(0,1fr)]'>
              <dt className='text-sm font-semibold'>{m.term}</dt>
              <dd className='text-muted-foreground text-sm'>{m.value}</dd>
            </div>
          ))}
        </Reveal>
      </IndexRow>
    </div>
  )
}

export default DesignSystemPage
