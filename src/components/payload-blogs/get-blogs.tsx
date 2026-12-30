'use client'
import { useRef } from 'react'
import useSWR from 'swr'
import Link from 'next/link'
import { createTimeline, stagger } from 'animejs'

import { useReveal } from '@/hooks'
import { fetcher, PAYLOAD_API_URL, truncate } from '@/lib'

import { AsyncState } from '../async-state'
import { SplitWords } from '../split-words'

interface Res {
  docs: Array<{
    id: number
    slug: string
    title: string
    excerpt?: string | null
  }>
}

const query = new URLSearchParams({
  depth: '1',
  'where[isPublished][equals]': 'true',
  'select[slug]': 'true',
  'select[title]': 'true',
  'select[excerpt]': 'true'
})

export const GetBlogs = () => {
  const {
    data: posts,
    isLoading,
    error,
    mutate,
    isValidating
  } = useSWR<Res>(`${PAYLOAD_API_URL}/api/franz-blogs?${query}`, fetcher, {
    revalidateIfStale: false,
    revalidateOnFocus: false,
    revalidateOnReconnect: false
  })
  const docs = posts?.docs

  return (
    <AsyncState isLoading={isLoading || isValidating} error={!!error || !docs} onRetry={() => mutate()} loader={<BlogListSkeleton />}>
      <BlogList docs={docs ?? []} />
    </AsyncState>
  )
}

// Also rendered on the server by the blogs page (see src/lib/blog.ts)
export const BlogList = ({ docs }: { docs: Res['docs'] }) =>
  docs.length ? (
    <ul className='mt-6'>
      {docs.map((item, idx) => (
        <PostRow key={item.id} post={item} index={idx} />
      ))}
    </ul>
  ) : (
    <p className='text-muted-foreground mt-6 border-y py-5'>No posts published yet.</p>
  )

// Entrance: the row's rules draw left to right, the title rises word by word, then the excerpt follows
const PostRow = ({ post, index }: { post: Res['docs'][number]; index: number }) => {
  const ref = useRef<HTMLLIElement>(null)

  useReveal(ref, el => {
    // Rows on screen together follow each other; capped so a long list doesn't lag behind the scroll
    const tl = createTimeline({ autoplay: false, delay: Math.min(index, 4) * 120, defaults: { ease: 'outQuart' } })
      .add(el.querySelectorAll('.post-rule'), { scaleX: [0, 1], duration: 1100, ease: 'inOutQuart' }, 0)
      .add(el.querySelectorAll('.word'), { translateY: ['110%', '0%'], duration: 1000, delay: stagger(45), ease: 'outExpo' }, 200)
    if (post.excerpt) tl.add(el.querySelector('.post-excerpt')!, { opacity: [0, 1], translateY: [12, 0], duration: 700 }, 450)
    return tl
  })

  return (
    <li ref={ref} className='relative pb-px first:pt-px'>
      {index === 0 && <span aria-hidden className='post-rule bg-border absolute inset-x-0 top-0 h-px origin-left' />}
      <Link href={`/blogs/${post.slug}`} className='group block py-5 text-base'>
        <p className='group-hover:text-signal-ink text-xl font-semibold tracking-tight transition-colors'>
          <SplitWords text={post.title} />
        </p>
        {post.excerpt && <p className='post-excerpt text-muted-foreground mt-1.5 text-sm leading-relaxed'>{truncate(post.excerpt, 210)}</p>}
      </Link>
      <span aria-hidden className='post-rule bg-border absolute inset-x-0 bottom-0 h-px origin-left' />
    </li>
  )
}

// Same shape as the list: title + two excerpt lines per row
const BlogListSkeleton = () => (
  <div role='status' className='mt-6 border-t'>
    <span className='sr-only'>Loading posts</span>
    {[70, 45, 58].map((titleWidth, i) => (
      <div key={i} aria-hidden className='border-b py-5'>
        <div className='shimmer h-6 rounded-md' style={{ width: `${titleWidth}%` }} />
        <div className='shimmer mt-3 h-3.5 w-full rounded' />
        <div className='shimmer mt-2 h-3.5 w-4/5 rounded' />
      </div>
    ))}
  </div>
)
