import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {ArrowLeft, ArrowRight, ArrowUpRight, Download} from 'lucide-react'
import Study from '@/components/study'
import { ProfileLinks } from '@/components/social'
import {projects} from '@/lib/projects'
import {email, resume} from '@/lib/profile'

type Props = {params:Promise<{slug:string}>}
export const dynamicParams = false
export function generateStaticParams() {
  return projects.map(({slug})=>({slug}))
}
async function projectFor({params}:Props) {
  const {slug} = await params
  return projects.find(project=>project.slug===slug) ?? notFound()
}
export async function generateMetadata(props:Props):Promise<Metadata> {
  const project = await projectFor(props)
  return {
    title: project.title + ' | Jawwad Kareem',
    robots: {index:false, follow:true},
  }
}
export default async function ProjectPage(props:Props) {
  const project = await projectFor(props)
  const next = projects[(project.index + 1) % projects.length]
  return <main className="case-page wrap py-10 sm:py-16" data-project={project.slug}>
    <div className="case-nav" role="navigation" aria-label="Case study navigation">
      <Link href="/#projects" prefetch={false} className="text-link"><ArrowLeft aria-hidden/>All case studies</Link>
      <a className="text-link" href={resume} download>Download résumé <Download aria-hidden/></a>
    </div>
    <Study project={project}/>
    <section className="case-contact" aria-labelledby="case-contact-heading">
      <h2 id="case-contact-heading">Get in touch</h2>
      <p>Contact Jawwad Kareem about this project or a role.</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
        <a className="pill primary" href={'mailto:' + email}>Email Jawwad <ArrowUpRight aria-hidden/></a>
        <ProfileLinks />
      </div>
    </section>
    <Link href={'/work/' + next.slug} prefetch={false} className="case-next text-link">
      <span>Next case study<strong>{next.title}</strong></span><ArrowRight aria-hidden/>
    </Link>
  </main>
}
