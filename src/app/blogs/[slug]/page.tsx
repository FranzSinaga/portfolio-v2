import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { BlogPost, GetDetailBlog } from '@/components/payload-blogs'
import { JsonLd } from '@/components/json-ld'
import { getPost } from '@/lib/blog'
import { SITE_NAME, SITE_URL } from '@/lib'

interface Props {
  params: Promise<{ slug: string }>
}

// undefined when the CMS can't be reached (the page then fetches in the browser instead)
const load = (slug: string) => getPost(slug).catch(() => undefined)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await load(slug)
  // null: the CMS has no such post, so the page renders the 404
  if (post === null) return { title: 'Page not found' }
  if (!post) return { title: 'Blog', alternates: { canonical: `/blogs/${slug}` } }
  const description = post.excerpt ?? undefined
  return {
    title: post.title,
    description,
    alternates: { canonical: `/blogs/${slug}` },
    openGraph: {
      type: 'article',
      siteName: SITE_NAME,
      locale: 'en_US',
      url: `/blogs/${slug}`,
      title: post.title,
      description,
      publishedTime: post.createdAt,
      modifiedTime: post.updatedAt,
      authors: [SITE_URL],
      images: ['/opengraph-image']
    }
  }
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params
  const post = await load(slug)
  if (post === null) notFound()

  return (
    <div className='mx-auto max-w-[1200px]'>
      <div className='mx-auto max-w-4xl py-6 md:px-4 md:py-8'>
        {post ? (
          <>
            <JsonLd
              data={{
                '@context': 'https://schema.org',
                '@type': 'BlogPosting',
                headline: post.title,
                description: post.excerpt ?? undefined,
                datePublished: post.createdAt,
                dateModified: post.updatedAt,
                url: `${SITE_URL}/blogs/${slug}`,
                author: { '@type': 'Person', name: SITE_NAME, url: SITE_URL }
              }}
            />
            <BlogPost post={post} />
          </>
        ) : (
          <GetDetailBlog />
        )}
      </div>
    </div>
  )
}
