'use client'
import Link from 'next/link'
import { useReadLocalStorage } from 'usehooks-ts'
import Particles from '@/components/magicui/particles'
import { Theme } from '@/types/theme.type'

const GlobalNotFound = () => {
  const selectedTheme = useReadLocalStorage<Theme>('theme')
  return (
    <div className='relative flex h-full flex-col items-center justify-center overflow-hidden'>
      <div className='text-foreground flex flex-col gap-y-4 text-center'>
        <h1 className='text-8xl font-extrabold tracking-tighter'>404</h1>
        <h2 className='text-muted-foreground text-2xl font-normal'>This page doesn&apos;t exist.</h2>
        <Link href='/' className='text-signal-ink mx-auto text-base underline underline-offset-4'>
          Go to the home page
        </Link>
      </div>
      <Particles className='absolute inset-0' quantity={200} ease={80} color={selectedTheme === 'dark' ? '#F2B33D' : '#8F5C00'} refresh />
    </div>
  )
}

export default GlobalNotFound
