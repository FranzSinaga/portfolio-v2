'use client'
import { useState } from 'react'

const NAMES: Record<number, string> = { 200: 'ExtraLight', 300: 'Light', 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold' }

// Live specimen of Bricolage's variable weight axis (200 to 800), the same axis the home name sweeps through
export const WeightSpecimen = () => {
  const [weight, setWeight] = useState(800)
  const name = NAMES[Math.round(weight / 100) * 100]

  return (
    <div>
      <p className='text-[13vw] leading-[0.95] tracking-tight break-words md:text-8xl' style={{ fontWeight: weight }}>
        Bricolage Grotesque
      </p>
      <div className='mt-8 flex max-w-xl flex-wrap items-center gap-x-5 gap-y-2'>
        <label htmlFor='weight' className='text-sm font-semibold'>
          Weight
        </label>
        <input
          id='weight'
          type='range'
          min={200}
          max={800}
          value={weight}
          onChange={e => setWeight(Number(e.target.value))}
          aria-valuetext={`${weight}, ${name}`}
          className='accent-signal h-2 min-w-40 flex-1 cursor-pointer'
        />
        <output htmlFor='weight' className='text-muted-foreground w-32 text-sm tabular-nums'>
          {weight} {name}
        </output>
      </div>
    </div>
  )
}
