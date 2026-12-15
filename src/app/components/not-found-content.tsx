'use client'
import { Fragment } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { IconHome } from '@tabler/icons-react'

import { buttonVariants } from '@/components/ui/button'
import { cn, MENUS_LIST } from '@/lib'

// Edit distance between two short strings (typos like /projetcs)
const distance = (a: string, b: string) => {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const row = [i]
    for (let j = 1; j <= b.length; j++) row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    prev = row
  }
  return prev[b.length]
}

// The closest real page by first segment: /blogs/old-post -> /blogs, /design -> /design-system, /projetcs -> /projects
const suggest = (path: string) => {
  const first = '/' + path.toLowerCase().split('/').filter(Boolean)[0]
  const pages = MENUS_LIST.filter(m => m.link !== '/')
  const best = pages.map(m => ({ m, d: first.length > 3 && m.link.startsWith(first) ? 0 : distance(first, m.link) })).sort((a, b) => a.d - b.d)[0]
  return best && best.d <= Math.max(2, Math.floor(best.m.link.length / 3)) ? best.m : undefined
}

const decode = (path: string) => {
  try {
    return decodeURIComponent(path)
  } catch {
    return path
  }
}

export const NotFoundContent = () => {
  const path = decode(usePathname() ?? '/')
  const match = suggest(path)

  return (
    <div className='mx-auto mt-5 max-w-300 pb-10'>
      <h1 className='text-xl font-bold md:text-2xl'>Page not found</h1>

      {/* Breaks after / and -, so long addresses wrap between segments; anywhere only for one unbroken run */}
      <p
        className={cn(
          'mt-10 line-clamp-3 leading-[0.95] font-extrabold tracking-tight [overflow-wrap:anywhere] md:mt-14',
          path.length > 20 ? 'text-[clamp(2rem,5.5vw,4.5rem)]' : 'text-[clamp(2.5rem,9vw,7rem)]'
        )}
      >
        {path.split(/(?<=[/-])/).map((part, i) => (
          <Fragment key={i}>
            {i > 1 && <wbr />}
            {part}
          </Fragment>
        ))}
        <span aria-hidden className='cursor-blink bg-signal ml-[0.08em] inline-block h-[0.09em] w-[0.5em]' />
      </p>

      <p className='text-muted-foreground mt-8 max-w-prose md:text-lg'>Nothing lives at this address. The page may have moved, or the link has a typo.</p>

      {match && (
        <p className='mt-6 text-lg md:text-xl'>
          Did you mean{' '}
          <Link href={match.link} className='decoration-signal/50 hover:decoration-signal font-bold underline underline-offset-4 transition-colors md:text-xl'>
            {match.link}
          </Link>
          ?
        </p>
      )}

      <Link href='/' className={buttonVariants({ size: 'lg', className: 'mt-10 px-6 md:mt-12' })}>
        <IconHome />
        Go to home page
      </Link>
    </div>
  )
}
