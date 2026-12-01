import { useRouter } from 'next/navigation'
import { IconArrowLeft } from '@tabler/icons-react'
import { startProgress } from '@/components/top-progress'

const GoBackDetailBlog = () => {
  const { push } = useRouter()
  return (
    <button
      type='button'
      onClick={() => {
        startProgress('/blogs')
        push('/blogs')
      }}
      className='text-muted-foreground hover:bg-accent hover:text-foreground mb-6 -ml-2 flex w-max cursor-pointer items-center gap-x-1 rounded-full px-2 py-1 font-mono text-sm transition-colors'
    >
      <IconArrowLeft name='ArrowLeft' size={16} />
      All posts
    </button>
  )
}

export default GoBackDetailBlog
