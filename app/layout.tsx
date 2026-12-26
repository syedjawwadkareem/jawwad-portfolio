import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { origin } from '@/lib/seo'
import './globals.css'

const geist = localFont({src:'../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2', variable:'--font-body', weight:'100 900', display:'swap'})
const mono = localFont({src:'../node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2', variable:'--font-code', weight:'100 900', display:'swap'})

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  verification: { google:process.env.GOOGLE_SITE_VERIFICATION },
}
export const viewport: Viewport = { themeColor:'#090909' }

export default function Layout({children}: {children: React.ReactNode}) {
  return <html className={geist.variable + " " + mono.variable} lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
    <head>
      <script dangerouslySetInnerHTML={{__html: `
        const root = document.documentElement
        root.dataset.js = 'on'
        root.dataset.motion = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'off' : 'on'
        try {
          if (localStorage.getItem('jk-theme') === 'light') root.dataset.theme = 'light'
          const preference = localStorage.getItem('jk-motion')
          if (preference === 'on' || preference === 'off') root.dataset.motion = preference
        } catch {}
      `}} />
    </head>
    <body id="home">{children}</body>
  </html>
}
