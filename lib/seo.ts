import type { Metadata } from 'next'
import { capabilities, github, githubHandle, linkedin, profile } from './profile'

// Keep preview deployments and local builds pointed at the public portfolio.
export const origin = new URL(process.env.SITE_URL || 'https://jawwad-portfolio-eight.vercel.app').origin
export const homepageLastModified = '2027-01-02T10:49:59Z'
const {name, givenName, familyName, role, headline, company, location, education} = profile
const siteTitle = `${name} | ${headline} at ${company}`
const bio = `${name} is a software engineer at ${company} in ${location.city}. An ${education.shortName} graduate, he builds TypeScript APIs, WebRTC dialers and AI voice agents.`

export function pageMetadata(): Metadata {
  const title = siteTitle
  const description = bio
  const url = origin + '/'
  const image = {url: origin + '/share.jpg', width:1200, height:630, alt:`Portrait of ${name}, software engineer building backend systems and AI agents for voice and chat`}
  return {
    title, description,
    authors: [{name, url:origin + '/'}],
    alternates: { canonical:url },
    robots: { index:true, follow:true, 'max-image-preview':'large' },
    openGraph: { title, description, url, siteName:name, locale:'en_PK', type:'profile', firstName:givenName, lastName:familyName, images:[image] },
    twitter: { card:'summary_large_image', title, description, images:[image] },
  }
}

const person = {
  '@type':'Person', '@id':origin + '/#person', name, givenName, familyName, url:origin + '/',
  alternateName:githubHandle, description:bio, image:origin + '/jawwad.webp', jobTitle:role,
  homeLocation:{'@type':'City',name:location.city,containedInPlace:{'@type':'Country',name:location.country}},
  worksFor:{'@type':'Organization',name:company},
  hasOccupation:{'@type':'Occupation',name:role,alternateName:headline,description:'Full-stack development of CRM and telecom applications with TypeScript, Node.js, React and Next.js.'},
  alumniOf:{'@type':'CollegeOrUniversity','@id':origin+'/#university',name:education.university,alternateName:education.shortName},
  hasCredential:{'@type':'EducationalOccupationalCredential',name:education.degree,credentialCategory:'Degree',educationalLevel:'Bachelor’s degree',recognizedBy:{'@id':origin+'/#university'}},
  knowsAbout:[...new Set(capabilities.flatMap(({title,skills}) => [title, ...skills]))],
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
