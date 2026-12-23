import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {ArrowLeft} from 'lucide-react'
import Study from '@/components/study'
import {projects} from '@/lib/projects'
import {pageMetadata, structuredData} from '@/lib/seo'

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
  return pageMetadata(await projectFor(props))
}
export default async function ProjectPage(props:Props) {
  const project = await projectFor(props)
  return <main className="case-page wrap py-10 sm:py-16">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:structuredData(project)}} />
    <Link href="/#projects" className="inline-flex items-center gap-3 mb-8 text-sm hover:text-orange-500"><ArrowLeft aria-hidden/>Jawwad Kareem · Selected work</Link>
    <article className="case-content"><Study key={project.slug} index={project.index}/></article>
  </main>
}
