import { Fragment } from 'react'

// Each word in its own clipping box, so it can rise into view from under its line. `.word` is the animation target.
// The padding and negative margin keep descenders inside the box without changing the line height.
export const SplitWords = ({ text }: { text: string }) => (
  <>
    {text.split(' ').map((word, i) => (
      <Fragment key={i}>
        {i > 0 && ' '}
        <span className='-mb-[0.15em] inline-block overflow-clip pb-[0.15em]'>
          <span className='word inline-block'>{word}</span>
        </span>
      </Fragment>
    ))}
  </>
)
