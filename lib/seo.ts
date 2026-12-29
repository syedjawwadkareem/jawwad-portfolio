import type { Metadata } from 'next'
import { github, linkedin, profile } from './profile'

// Keep preview deployments and local builds pointed at the public portfolio.
export const origin = new URL(process.env.SITE_URL || 'https://jawwad-portfolio-eight.vercel.app').origin
export const homepageLastModified = '2026-12-29'
const {name, role, company, location, education} = profile
const siteTitle = `${name} | ${role} at ${company}`
const bio = `${name}, software engineer at ${company} in ${location.city}, ${location.country}. ${education.shortName} graduate working with TypeScript, APIs, WebRTC, and AI voice.`

export function pageMetadata(): Metadata {
  const title = siteTitle
  const description = bio
  const url = origin + '/'
  const image = {url: origin + '/share.jpg', width:1200, height:630, alt:'Portfolio preview for Jawwad Kareem, software engineer in Karachi, Pakistan'}
  return {
    title, description,
    authors: [{name, url:origin + '/'}],
    alternates: { canonical:url },
    robots: { index:true, follow:true, 'max-image-preview':'large' },
    openGraph: { title, description, url, siteName:name, locale:'en_PK', type:'profile', images:[image] },
    twitter: { card:'summary_large_image', title, description, images:[image] },
  }
}

const person = {
  '@type':'Person', '@id':origin + '/#person', name, url:origin + '/',
  description:bio, image:origin + '/jawwad.webp', jobTitle:role,
  homeLocation:{'@type':'City',name:location.city,containedInPlace:{'@type':'Country',name:location.country}},
  worksFor:{'@type':'Organization',name:company},
  hasOccupation:{'@type':'Occupation',name:role,description:'Full-stack TypeScript, REST and SOAP integrations, WebRTC, and AI telephony.'},
  alumniOf:{'@type':'CollegeOrUniversity','@id':origin+'/#university',name:education.university,alternateName:education.shortName},
  hasCredential:{'@type':'EducationalOccupationalCredential',name:education.degree,credentialCategory:'Degree',recognizedBy:{'@id':origin+'/#university'}},
  knowsAbout:['TypeScript','Node.js','Express','NestJS','MongoDB','Next.js','React','Python','FastAPI','REST APIs','SOAP APIs','Socket.IO','WebRTC','OpenAI Realtime','Asterisk','SIP'],
  sameAs:[github, linkedin],
}

export function structuredData() {
  const site = {'@type':'WebSite', '@id':origin + '/#website', name, url:origin + '/', inLanguage:'en', publisher:{'@id':person['@id']}}
  const graph = [site, person, {
    '@type':'ProfilePage', '@id':origin+'/#profile', url:origin + '/', name:siteTitle, description:bio, inLanguage:'en', dateModified:homepageLastModified,
    mainEntity:{'@id':person['@id']}, isPartOf:{'@id':site['@id']},
  }]
  return JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')
}
