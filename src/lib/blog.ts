import { PAYLOAD_API_URL } from './constants'
import type { Blog } from '@/types/payload.types'

// Server-side blog fetches, cached for an hour (ISR), so posts are in the HTML that crawlers and link previews see.
// Both throw when the CMS can't be reached; callers then fall back to the client-side components, which can retry.

const get = async <T>(query: string): Promise<{ docs: T[] }> => {
  const res = await fetch(`${PAYLOAD_API_URL}/api/franz-blogs?${query}`, { next: { revalidate: 3600 } })
  if (!res.ok) throw new Error(`CMS responded ${res.status}`)
  return res.json()
}

export type BlogSummary = Pick<Blog, 'id' | 'slug' | 'title' | 'excerpt' | 'updatedAt'>

export const getPublishedPosts = async () => {
  const query = new URLSearchParams({ depth: '0', limit: '100', 'where[isPublished][equals]': 'true' })
  for (const field of ['slug', 'title', 'excerpt', 'updatedAt']) query.set(`select[${field}]`, 'true')
  return (await get<BlogSummary>(query.toString())).docs
}

// null when no post has this slug
export const getPost = async (slug: string) => {
  const query = new URLSearchParams({ depth: '1', 'where[slug][equals]': slug })
  return (await get<Blog>(query.toString())).docs[0] ?? null
}
