import type { Metadata } from 'next'
import { github, linkedin } from './profile'
import { projects, type Project } from './projects'

// Keep preview deployments and local builds pointed at the public portfolio.
export const origin = new URL(process.env.SITE_URL || 'https://jawwad-portfolio-eight.vercel.app').origin
export const name = 'Jawwad Kareem'
export const siteTitle = name + ' — Software Engineer in Karachi, Pakistan'
const bio = 'Jawwad Kareem is a software engineer in Karachi, Pakistan. See case studies on Node.js and NestJS APIs, Next.js apps, dealership reporting, WebRTC and AI voice.'

export function pageMetadata(project?: Project): Metadata {
  const title = project ? project.title + ' — ' + project.focus + ' | ' + name : siteTitle
  const description = project?.summary ?? bio
  const url = project ? origin + '/work/' + project.slug : origin + '/'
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

export function structuredData(project?: Project) {
  const site = {'@type':'WebSite', '@id':origin + '/#website', name, url:origin + '/'}
  const graph: object[] = [site, person]
  if (project) {
    const url = origin + '/work/' + project.slug
    graph.push({
      '@type':'CreativeWork', '@id':url, url, name:project.title,
      description:project.summary, author:{'@id':person['@id']},
      isPartOf:{'@id':site['@id']}, keywords:project.stack,
    }, {
      '@type':'BreadcrumbList',
      itemListElement:[
        {'@type':'ListItem',position:1,name,item:origin + '/'},
        {'@type':'ListItem',position:2,name:project.title,item:url},
      ],
    })
  } else {
    graph.push({
      '@type':'ProfilePage', url:origin + '/', name:siteTitle, description:bio,
      mainEntity:{'@id':person['@id']}, isPartOf:{'@id':site['@id']},
      hasPart:projects.map(({slug,title})=>({
        '@type':'CreativeWork','@id':origin + '/work/' + slug,name:title,url:origin + '/work/' + slug,
      })),
    })
  }
  return JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')
}
