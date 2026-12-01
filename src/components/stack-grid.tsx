import { cn } from '@/lib'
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
  IconBrandGithubFilled,
  IconTerminal
} from '@tabler/icons-react'

// Every item gets the same icon box and text size so the grid reads evenly.
// The Go glyph is wide and short, so it is drawn larger to look the same size as the rest.
const STACK = [
  { title: 'React', description: 'UI library', icon: <IconBrandReact size={20} stroke={1.5} /> },
  { title: 'Vue', description: 'UI framework', icon: <IconBrandVue size={20} stroke={1.5} /> },
  { title: 'TypeScript', description: 'Type safety', icon: <IconBrandTypescript size={20} stroke={1.5} /> },
  { title: 'Tailwind CSS', description: 'Styling', icon: <IconBrandTailwind size={20} stroke={1.5} /> },
  { title: 'Go', description: 'Backend', icon: <IconBrandGolang size={26} stroke={1.5} /> },
  { title: 'Figma', description: 'Product design', icon: <IconBrandFigma size={20} stroke={1.5} /> },
  { title: 'VS Code', description: 'Code editor', icon: <IconBrandVscode size={20} stroke={1.5} /> },
  { title: 'Claude Code', description: 'AI coding agent', icon: <IconTerminal size={20} stroke={1.5} /> },
  { title: 'Notion', description: 'Notes', icon: <IconBrandNotion size={20} stroke={1.5} /> },
  { title: 'Git', description: 'Version control', icon: <IconBrandGithubFilled size={20} /> },
  { title: 'Vercel', description: 'Web hosting', icon: <IconTriangle size={18} className='fill-current' /> },
  { title: 'Discord', description: 'Chat and voice', icon: <IconBrandDiscordFilled size={20} /> }
]

// className: extra grid classes, such as the column count for the space it sits in (about vs home)
export const StackGrid = ({ className }: { className?: string }) => (
  <ul className={cn('grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3', className)}>
    {STACK.map(e => (
      <li key={e.title} className='group flex items-center gap-x-3'>
        <span aria-hidden className='text-muted-foreground group-hover:text-signal flex size-10 shrink-0 items-center justify-center rounded-lg border transition-colors'>
          {e.icon}
        </span>
        <span className='min-w-0'>
          <span className='block truncate text-sm font-semibold'>{e.title}</span>
          <span className='text-muted-foreground block truncate text-xs'>{e.description}</span>
        </span>
      </li>
    ))}
  </ul>
)
