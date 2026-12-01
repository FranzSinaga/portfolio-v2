import { GetDetailBlog } from '@/components/payload-blogs'

export default async function BlogDetailPage() {
  return (
    <div className='mx-auto max-w-[1200px]'>
      <div className='mx-auto max-w-4xl py-6 md:px-4 md:py-8'>
        <GetDetailBlog />
      </div>
    </div>
  )
}
