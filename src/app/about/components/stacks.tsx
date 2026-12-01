import { StackGrid } from '@/components/stack-grid'

export const Stacks = () => {
  return (
    <section className='text-foreground md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] md:gap-x-10 md:px-10'>
      <div>
        <h4 className='font-bold'>Stacks</h4>
        <p className='text-muted-foreground mt-1 max-w-48'>Things I use all the time</p>
      </div>

      <StackGrid className='mt-6 md:mt-0' />
    </section>
  )
}
