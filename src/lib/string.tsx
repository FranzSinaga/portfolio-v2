export function capitalizeFirstLetter(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1)
}

export function truncate(value: string, length = 10) {
  return value.length > length ? value.slice(0, length) + '...' : value
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

interface formatTextParam {
  format: string
  text: string
  isLink?: boolean
  linkFields?: { linkType: string; newTab: string; url: string; [k: string]: string }
  index?: number
}

export const formatText = ({ format, text, isLink, linkFields, index }: formatTextParam) => {
  const classes = []

  if (Number(format) & 1) classes.push('font-bold') // Bold
  if (Number(format) & 2) classes.push('italic') // Italic
  if (Number(format) & 4) classes.push('line-through') // Strikethrough
  if (Number(format) & 8) classes.push('underline') // Underline

  const isCode = (Number(format) & 16) > 0

  if (isLink)
    return (
      <span key={index}>
        <a
          href={linkFields?.url}
          target={linkFields?.newTab ? '_blank' : '_self'}
          className='text-signal-ink text-[length:inherit] underline decoration-1 underline-offset-4 hover:decoration-2'
        >
          {text}
        </a>
      </span>
    )

  if (isCode)
    return (
      <code className='bg-muted rounded border px-1 py-0.5 font-mono text-[0.85em]' key={index}>
        {text}
      </code>
    )

  return (
    <span key={index} className={classes.join(' ')}>
      {text}
    </span>
  )
}
