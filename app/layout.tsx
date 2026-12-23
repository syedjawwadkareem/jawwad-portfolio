import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'

const geist = localFont({src:'../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2', variable:'--font-body', weight:'100 900', display:'swap'})
const mono = localFont({src:'../node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2', variable:'--font-code', weight:'100 900', display:'swap'})

const title = 'Jawwad Kareem — Software Engineer'
const description = 'Software engineer based in Karachi, Pakistan. Explore Jawwad Kareem’s work in backend development, API design, AI voice agents and chatbots.'
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || (host ? 'https://' + host : 'http://localhost:3000')),
  title: { default: title, template: '%s · Jawwad Kareem' }, description,
  icons: { icon: '/mark.svg' },
  openGraph: { title, description, type: 'website', images: [{url: '/share.jpg', width:1200, height:630, alt:title}] },
  twitter: { card:'summary_large_image', images: ['/share.jpg'] },
}
export const viewport: Viewport = { themeColor:'#090909' }

export default function Layout({children}: {children: React.ReactNode}) {
  return <html className={geist.variable + " " + mono.variable} lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
    <head>
      <script dangerouslySetInnerHTML={{__html: "try{if(localStorage.getItem('jk-theme')==='light')document.documentElement.dataset.theme='light'}catch{}"}} />
    </head>
    <body id="home">{children}</body>
  </html>
}
