import type { Metadata } from 'next'

import { BlogList, GetBlogs } from '@/components/payload-blogs'
import { getPublishedPosts } from '@/lib/blog'

export const metadata: Metadata = {
  title: 'Blogs',
  description: "Notes and guides by Franz Sinaga on web development, tooling and what I'm learning.",
  alternates: { canonical: '/blogs' }
}

export default async function BlogPage() {
  // Rendered on the server for crawlers; falls back to fetching in the browser if the CMS is down
  const posts = await getPublishedPosts().catch(() => undefined)
  return (
    <div className='mx-auto max-w-[1200px]'>
      <div className='mx-auto max-w-4xl py-8 md:px-4'>
        <div className='mb-3'>
          <h1 className='text-xl font-bold md:text-2xl'>Blogs</h1>
          <p className='text-muted-foreground mt-1'>{"This is where I share everything I'm learning."}</p>
        </div>
        {posts ? <BlogList docs={posts} /> : <GetBlogs />}
      </div>
    </div>
  )
}
