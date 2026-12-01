import React from 'react'
import { Bricolage_Grotesque } from 'next/font/google'
import { GeistMono } from 'geist/font/mono'

import { IS_LOCAL } from '@/lib/constants'

import ScreenIndicator from '@/components/screen-indicator'
import PageWrapper from '@/components/layout/page-wrapper'
import { TopProgress } from '@/components/top-progress'

import 'lenis/dist/lenis.css'
import './globals.css'

const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', axes: ['opsz'] })

export const metadata = {
  title: 'Franz',
  description:
    'Experienced web developer who showcases responsive and easy-to-use web applications. Skilled in front-end technologies, with a focus on clean code and innovative solutions.'
}

const RootLayout = ({
  children
}: Readonly<{
  children: React.ReactNode
}>) => {
  return (
    <html lang='en' className={`${bricolage.variable} ${GeistMono.variable}`}>
      <body>
        <TopProgress />
        <PageWrapper>{children}</PageWrapper>
        {IS_LOCAL && <ScreenIndicator />}
      </body>
    </html>
  )
}

export default RootLayout
