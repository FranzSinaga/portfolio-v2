import { IndexRow } from '@/components/index-row'
import { StackReveal } from '@/components/section-reveals'
import { StackGrid } from '@/components/stack-grid'

export const Stacks = () => (
  <IndexRow title='Stacks' description='Things I use all the time'>
    <StackReveal>
      <StackGrid />
    </StackReveal>
  </IndexRow>
)
