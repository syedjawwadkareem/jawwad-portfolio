import type {Metadata} from 'next'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {ArrowLeft} from 'lucide-react'
import Study from '@/components/study'
import {projects} from '@/lib/projects'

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
  const {title,description,slug} = await projectFor(props)
  return {title,description,alternates:{canonical:'/work/'+slug},openGraph:{title,description,images:['/share.jpg']}}
}
export default async function ProjectPage(props:Props) {
  const project = await projectFor(props)
  return <main className="case-page wrap py-10 sm:py-16">
    <Link href="/#projects" className="inline-flex items-center gap-3 mb-8 text-sm hover:text-orange-500"><ArrowLeft aria-hidden/>Selected work</Link>
    <article className="case-content"><Study key={project.slug} index={project.index}/></article>
  </main>
}
