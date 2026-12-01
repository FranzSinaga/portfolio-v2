import React from 'react'
import { Bricolage_Grotesque } from 'next/font/google'
import { GeistMono } from 'geist/font/mono'

import type { Metadata } from 'next'

import { IS_LOCAL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/constants'
import { getLatestRelease } from '@/lib/github'

import ScreenIndicator from '@/components/screen-indicator'
import PageWrapper from '@/components/layout/page-wrapper'
import { TopProgress } from '@/components/top-progress'

import 'lenis/dist/lenis.css'
import './globals.css'

const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', axes: ['opsz'] })

// Pages set their own title, description and canonical; the Open Graph image comes from opengraph-image.tsx
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} | Software Engineer`, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'en_US' },
  twitter: { card: 'summary_large_image' }
}

const RootLayout = async ({
  children
}: Readonly<{
  children: React.ReactNode
}>) => {
  const release = await getLatestRelease()
  return (
    <html lang='en' className={`${bricolage.variable} ${GeistMono.variable}`}>
      <body>
        <TopProgress />
        <PageWrapper release={release}>{children}</PageWrapper>
        {IS_LOCAL && <ScreenIndicator />}
      </body>
    </html>
  )
}

export default RootLayout
