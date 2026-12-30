import { Theme } from '@/types/theme.type'
import type { Icon } from '@tabler/icons-react'
import { IconBook2, IconBriefcase, IconDeviceLaptop, IconHome, IconMoonStars, IconPaint, IconSun, IconUser } from '@tabler/icons-react'

export const THEMES_LIST: { name: string; icon: Icon; value: Theme }[] = [
  { name: 'Dark', icon: IconMoonStars, value: 'dark' },
  { name: 'Light', icon: IconSun, value: 'light' }
]

type Menus = 'Home' | 'About' | 'Work Experiences' | 'Projects' | 'Design System' | 'Contact' | 'Playground' | 'Blogs'
export const MENUS_LIST: { name: Menus; link: string; icon?: Icon }[] = [
  { link: '/', name: 'Home', icon: IconHome },
  { link: '/about', name: 'About', icon: IconUser },
  { link: '/experience', name: 'Work Experiences', icon: IconBriefcase },
  { link: '/projects', name: 'Projects', icon: IconDeviceLaptop },
  { link: '/blogs', name: 'Blogs', icon: IconBook2 },
  { link: '/design-system', name: 'Design System', icon: IconPaint }
  // { link: '/playground', name: 'Playground', icon: 'Album' }
  // { link: '/contact', name: 'Contact', icon: 'PhoneCall' }
]

export const IS_LOCAL = process.env.NODE_ENV !== 'production'
export const PAYLOAD_API_URL = process.env.NEXT_PUBLIC_PAYLOAD_API_URL

// Production origin: canonical URLs, sitemap, Open Graph and structured data
export const SITE_URL = 'https://franzsinaga.com'
export const SITE_NAME = 'Franz Sinaga'
export const SITE_DESCRIPTION =
  'Franz Sinaga is a software engineer in Indonesia with over 5 years of experience building scalable web applications with React, Next.js, Vue and TypeScript.'
export const SOCIAL_LINKS = ['https://github.com/FranzSinaga', 'https://www.linkedin.com/in/franzsng/']

export interface Project {
  image: string
  // Optional screenshot for the light theme; `image` is then shown in dark only
  imageLight?: string
  description: string
  title: string
  stacks: string[]
  // Shown in "Highlighted projects" on the home page
  featured?: boolean
}

export const PROJECTS_LIST: Project[] = [
  {
    image: '/projects/inaproc-katalog.png',
    description:
      "INAPROC e-Katalog, Indonesia's government procurement platform, where I build the payments domain with my team at GovTech Procurement, from Virtual Account, QRIS and credit card flows to vendor billing, in a large Next.js monorepo",
    title: 'INAPROC e-Katalog',
    featured: true,
    stacks: ['Next.js', 'React', 'TypeScript', 'GraphQL', 'Turborepo', 'Vitest']
  },
  {
    image: '/projects/polaris-msig.png',
    description:
      'POLARIS, the core web application of MSIG Life Insurance Indonesia, built with my team at MSIG with a focus on performance, scalable Zustand state management and reusable components',
    title: 'POLARIS by MSIG Life',
    featured: true,
    stacks: ['React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Zustand']
  },
  {
    image: '/projects/payload-cms.png',
    imageLight: '/projects/payload-cms-light.png',
    description:
      'Fully customized, self-hosted Payload 3 headless CMS that serves content for multiple independent sites, with a customized admin panel, Lexical rich-text blocks, and Postgres migrations',
    title: 'Payload Headless CMS',
    featured: true,
    stacks: ['Payload CMS', 'Next.js', 'PostgreSQL', 'Docker']
  },
  {
    image: '/projects/devtools-web.png',
    description:
      'Collection of developer tools in one app, from UUID, QR and password generators to JWT, Base64 and URL encoders, a JSON formatter and converters, all running entirely in the browser',
    title: 'DevTools Web',
    featured: true,
    stacks: ['SvelteKit', 'Svelte 5', 'Tailwind CSS', 'shadcn-svelte']
  },
  {
    image: '/projects/portfolio-v2.png',
    imageLight: '/projects/portfolio-v2-light.png',
    description: 'Portfolio website version 2 built with Next.js and Tailwind CSS, animated with anime.js, with a blog powered by Payload CMS',
    title: 'Portfolio V2',
    stacks: ['Next.js', 'Tailwind CSS', 'anime.js', 'Payload CMS']
  },
  {
    image: '/projects/portfolio-margaretta.png',
    description:
      'Portfolio website for a quality assurance and technical writing professional, with an ink-on-paper look, an animated intro, and work experience, courses and projects managed in Payload CMS',
    title: 'Web Portfolio',
    stacks: ['React Router', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Payload CMS']
  },
  {
    image: '/projects/portfolio-v1.png',
    imageLight: '/projects/portfolio-v1-light.png',
    description: 'Portfolio website version 1, built with Next.js and Tailwind CSS and animated with Motion, with light and dark themes',
    title: 'Portfolio V1',
    stacks: ['Next.js', 'Tailwind CSS', 'Motion']
  }
]
