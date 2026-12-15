import type { MetadataRoute } from 'next'

import { SITE_URL } from '@/lib'
import { getPublishedPosts } from '@/lib/blog'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ['', '/about', '/experience', '/projects', '/blogs', '/design-system'].map(path => ({ url: `${SITE_URL}${path}` }))
  // Without the CMS, the sitemap still lists the pages; posts come back on the next revalidation
  const posts = await getPublishedPosts().catch(() => [])
  return [...pages, ...posts.map(p => ({ url: `${SITE_URL}/blogs/${p.slug}`, lastModified: p.updatedAt }))]
}
