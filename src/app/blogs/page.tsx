import { GetBlogs } from '@/components/payload-blogs'

export const metadata = {
  title: 'Franz | Blogs'
}

export default async function BlogPage() {
  return (
    <div className='mx-auto max-w-[1200px]'>
      <div className='mx-auto max-w-4xl py-8 md:px-4'>
        <div className='mb-3'>
          <h3 className='font-bold'>Blogs</h3>
          <p className='text-muted-foreground mt-1'>{"This is where I share everything I'm learning."}</p>
        </div>
        <GetBlogs />
      </div>
    </div>
  )
}
