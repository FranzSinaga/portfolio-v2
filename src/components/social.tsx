import { IconBrandGithub, IconBrandLinkedin, IconMail } from '@tabler/icons-react'

const iconLink = 'text-foreground hover:border-signal hover:text-signal-ink flex items-center rounded-full border p-2.5 transition-colors duration-200'

// compact: icon-only email, for tight spots like the mobile drawer
const SocialList = ({ compact }: { compact?: boolean }) => {
  return (
    <div className='flex flex-row flex-wrap items-center gap-3'>
      {compact ? (
        <a href='mailto:sinagafranz12@gmail.com' aria-label='Email' className={iconLink}>
          <IconMail size={20} />
        </a>
      ) : (
        <a
          href='mailto:sinagafranz12@gmail.com'
          className='bg-foreground text-background flex items-center gap-x-2 rounded-full px-5 py-2.5 transition-opacity duration-200 hover:opacity-85'
        >
          <IconMail size={18} />
          <span>sinagafranz12@gmail.com</span>
        </a>
      )}
      <a href='https://github.com/FranzSinaga' target='_blank' rel='noopener noreferrer' aria-label='GitHub' className={iconLink}>
        <IconBrandGithub size={20} />
      </a>
      <a href='https://www.linkedin.com/in/franzsng/' target='_blank' rel='noopener noreferrer' aria-label='LinkedIn' className={iconLink}>
        <IconBrandLinkedin size={20} />
      </a>
    </div>
  )
}

export default SocialList
