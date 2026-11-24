import {
  IconBrandFigma,
  IconBrandVscode,
  IconBrandNotion,
  IconTriangle,
  IconBrandReact,
  IconBrandVue,
  IconBrandTailwind,
  IconBrandTypescript,
  IconBrandGolang,
  IconBrandDiscordFilled,
  IconBrandGithubFilled
} from '@tabler/icons-react'

const Languages = [
  { title: 'React', icon: <IconBrandReact size={18} /> },
  { title: 'Vue', icon: <IconBrandVue size={18} /> },
  { title: 'TypeScript', icon: <IconBrandTypescript size={18} /> },
  { title: 'Tailwind CSS', icon: <IconBrandTailwind size={18} /> },
  { title: 'Go', icon: <IconBrandGolang size={22} /> }
]

const Tools = [
  { title: 'Figma', description: 'Product design', icon: <IconBrandFigma size={20} /> },
  { title: 'VS Code', description: 'Code editor', icon: <IconBrandVscode size={20} /> },
  { title: 'Notion', description: 'Productivity and notes', icon: <IconBrandNotion size={20} /> },
  { title: 'Git', description: 'Version control', icon: <IconBrandGithubFilled size={20} /> },
  { title: 'Vercel', description: 'Web hosting', icon: <IconTriangle size={20} className='fill-current' /> },
  { title: 'Discord', description: 'Chat and voice', icon: <IconBrandDiscordFilled size={20} /> }
]

export const Stacks = () => {
  return (
    <div className='rounded-2xl border p-5 md:p-6'>
      <h4 className='font-bold'>Stacks</h4>
      <p className='text-muted-foreground text-sm'>Things I use all the time</p>

      <p className='text-muted-foreground mt-5 mb-2.5 font-mono text-xs'>Languages and frameworks</p>
      <ul className='flex flex-wrap gap-x-6 gap-y-2'>
        {Languages.map(e => (
          <li key={e.title} className='flex items-center gap-x-2'>
            <span className='text-muted-foreground'>{e.icon}</span>
            <span className='text-sm font-semibold'>{e.title}</span>
          </li>
        ))}
      </ul>

      <p className='text-muted-foreground mt-5 mb-2.5 font-mono text-xs'>Tools</p>
      <ul className='grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-3'>
        {Tools.map(e => (
          <li key={e.title} className='flex items-center gap-x-3'>
            <span className='text-muted-foreground'>{e.icon}</span>
            <span>
              <span className='block text-sm font-semibold'>{e.title}</span>
              <span className='text-muted-foreground block text-xs'>{e.description}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
