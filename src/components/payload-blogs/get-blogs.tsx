'use client'
import useSWR from 'swr'
import Link from 'next/link'
import { fetcher, PAYLOAD_API_URL, truncate } from '@/lib'

import BlurFade from '../magicui/blur-fade'
import { AsyncState } from '../async-state'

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
export const BlogList = ({ docs }: { docs: Res['docs'] }) => (
  <ul className='mt-6 border-t'>
    {docs.length ? (
      docs.map((item, key) => (
        <li key={item.id} className='border-b'>
          <BlurFade delay={0.25 + key * 0.05} inView>
            <Link href={`/blogs/${item.slug}`} className='group block py-5 text-base'>
              <div className='flex w-full items-center justify-between gap-x-2'>
                <p className='group-hover:text-signal-ink text-xl font-semibold tracking-tight transition-colors'>{item.title}</p>
                {/* <p className='mt-0.5 flex items-center gap-x-1 text-xs'>
                <IconCalendar size={15} />
                {dayjs(item.updatedAt).format('DD MMMM YYYY, HH:mm')}
              </p> */}
              </div>
              {item.excerpt && <p className='text-muted-foreground mt-1.5 text-sm leading-relaxed'>{truncate(item.excerpt, 210)}</p>}
            </Link>
          </BlurFade>
        </li>
      ))
    ) : (
      <p className='text-muted-foreground py-5'>No posts published yet.</p>
    )}
  </ul>
)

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
