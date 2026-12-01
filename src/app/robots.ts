import type { MetadataRoute } from 'next'

import { SITE_URL } from '@/lib'

// Everything may be crawled; unlisted pages (style guide, playground, contact) opt out with a noindex meta tag instead,
// which crawlers can only see if they're allowed to fetch the page
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`
  }
}
