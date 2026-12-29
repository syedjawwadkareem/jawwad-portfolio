import type { Metadata } from 'next'
import { github, linkedin } from './profile'

// Keep preview deployments and local builds pointed at the public portfolio.
export const origin = new URL(process.env.SITE_URL || 'https://jawwad-portfolio-eight.vercel.app').origin
export const name = 'Jawwad Kareem'
export const siteTitle = name + ' — Software Engineer in Karachi, Pakistan'
const bio = 'Jawwad Kareem is a software engineer in Karachi, Pakistan. See case studies on Node.js and NestJS APIs, Next.js apps, dealership reporting, WebRTC and AI voice.'

export function pageMetadata(): Metadata {
  const title = siteTitle
  const description = bio
  const url = origin + '/'
  const image = {url: origin + '/share.jpg', width:1200, height:630, alt:'Portfolio preview for Jawwad Kareem, software engineer in Karachi, Pakistan'}
  return {
    title, description,
    authors: [{name, url:origin + '/'}],
    alternates: { canonical:url },
    openGraph: { title, description, url, siteName:name, type:'website', images:[image] },
    twitter: { card:'summary_large_image', title, description, images:[image] },
  }
}

const person = {
  '@type':'Person', '@id':origin + '/#person', name, url:origin + '/',
  image:origin + '/jawwad.webp',
  jobTitle:'Software Engineer',
  homeLocation:{'@type':'City',name:'Karachi, Pakistan'},
  alumniOf:{'@type':'CollegeOrUniversity', name:'NED University of Engineering & Technology'},
  sameAs:[github, linkedin],
}

export function structuredData() {
  const site = {'@type':'WebSite', '@id':origin + '/#website', name, url:origin + '/'}
  const graph = [site, person, {
    '@type':'ProfilePage', url:origin + '/', name:siteTitle, description:bio,
    mainEntity:{'@id':person['@id']}, isPartOf:{'@id':site['@id']},
  }]
  return JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')
}
