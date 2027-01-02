import { Mail } from 'lucide-react'
import { email, github, githubHandle, linkedin, profile } from '@/lib/profile'

export function BrandIcons() {
  return <svg className="symbols" aria-hidden="true">
    <symbol id="github" viewBox="0 0 24 24">
      <path stroke="none" fill="currentColor" d="M12 .7a11.6 11.6 0 0 0-3.67 22.61c.58.11.79-.25.79-.56v-2.17c-3.22.7-3.9-1.37-3.9-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.77 2.72 1.26 3.39.97.1-.75.4-1.26.74-1.55-2.58-.29-5.28-1.29-5.28-5.73 0-1.27.45-2.3 1.19-3.11-.12-.3-.52-1.48.12-3.07 0 0 .98-.31 3.19 1.19a11.1 11.1 0 0 1 5.82 0c2.21-1.5 3.18-1.19 3.18-1.19.64 1.59.24 2.77.12 3.07.74.81 1.19 1.84 1.19 3.11 0 4.45-2.71 5.43-5.29 5.72.42.36.79 1.07.79 2.15v3.19c0 .31.21.68.8.56A11.6 11.6 0 0 0 12 .7Z"/>
    </symbol>
    <symbol id="linkedin" viewBox="0 0 24 24">
      <path stroke="none" fill="currentColor" fillRule="evenodd" d="M3 1.5h18c.8 0 1.5.7 1.5 1.5v18c0 .8-.7 1.5-1.5 1.5H3c-.8 0-1.5-.7-1.5-1.5V3c0-.8.7-1.5 1.5-1.5ZM6.35 4a1.88 1.88 0 1 0 0 3.76 1.88 1.88 0 1 0 0-3.76ZM4.7 9.2v10h3.25v-10Zm5.3 0v10h3.2v-4.95c0-1.31.25-2.55 1.87-2.55 1.6 0 1.63 1.45 1.63 2.64v4.86h3.2v-5.5c0-2.7-.58-4.75-3.7-4.75-1.5 0-2.55.82-3 1.61h-.05V9.2Z"/>
    </symbol>
  </svg>
}

const profiles = [
  { href: github, name: 'GitHub', icon: '#github', label: `GitHub profile of @${githubHandle}` },
  { href: linkedin, name: 'LinkedIn', icon: '#linkedin', label: `LinkedIn profile of ${profile.name}` },
]

export function ProfileLinks({ variant = 'text' }: { variant?: 'text' | 'icons' | 'both' }) {
  return profiles.map(({href, name, icon, label}) =>
    <a key={href} href={href} rel="me" className={variant === 'text' ? 'text-link' : undefined} aria-label={label}>
      {variant !== 'text' && <svg aria-hidden><use href={icon} /></svg>}
      {variant !== 'icons' && name}
    </a>
  )
}

export function Social({ labels = false }: { labels?: boolean }) {
  return <div className={labels ? 'social social-labeled' : 'social'}>
    <ProfileLinks variant={labels ? 'both' : 'icons'} />
    <a href={'mailto:' + email} aria-label="Email Jawwad"><Mail aria-hidden />{labels && 'Email'}</a>
  </div>
}
