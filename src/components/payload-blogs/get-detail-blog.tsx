'use client'
import useSWR from 'swr'
import { useParams } from 'next/navigation'
import { fetcher, PAYLOAD_API_URL } from '@/lib'

import { AsyncState } from '../async-state'
import { RichText } from '../rich-text'

import { Blog } from '@/types/payload.types'
import GoBackDetailBlog from '../blogs/go-back'

interface Res {
  docs: Blog[]
}

export const GetDetailBlog = () => {
  const params = useParams<{ slug: string }>()
  const { slug } = params!
  const {
    data: posts,
    isLoading,
    error,
    mutate,
    isValidating
  } = useSWR<Res>(`${PAYLOAD_API_URL}/api/franz-blogs?depth=1&where[slug][equals]=${slug}`, fetcher, {
    revalidateIfStale: false,
    revalidateOnFocus: false,
    revalidateOnReconnect: false
  })
  const docs = posts?.docs[0]

  return (
    <AsyncState isLoading={isLoading || isValidating} error={!!error || !docs} onRetry={() => mutate()} loader={<BlogPostSkeleton />}>
      <GoBackDetailBlog />
      <article className='space-y-4 text-lg leading-relaxed [&_h1]:mt-10 [&_h1,&_h2,&_h3]:font-bold [&_h2]:mt-8 [&_h3]:mt-6'>
        <RichText content={docs?.content} />
      </article>
    </AsyncState>
  )
}

// Same shape as a post: back button, title, paragraphs, a code/image block, more paragraphs
const BlogPostSkeleton = () => (
  <div role='status'>
    <span className='sr-only'>Loading post</span>
    <div aria-hidden>
      <div className='shimmer mb-6 h-7 w-24 rounded-full' />
      <div className='shimmer h-10 w-3/4 rounded-md' />
      <div className='mt-8 space-y-3'>
        {[100, 96, 100, 88, 55].map((w, i) => (
          <div key={i} className='shimmer h-4 rounded' style={{ width: `${w}%` }} />
        ))}
      </div>
      <div className='shimmer mt-8 h-44 w-full rounded-xl' />
      <div className='mt-8 space-y-3'>
        {[100, 92, 70].map((w, i) => (
          <div key={i} className='shimmer h-4 rounded' style={{ width: `${w}%` }} />
        ))}
      </div>
    </div>
  </div>
)
