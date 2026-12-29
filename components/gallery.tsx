import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { projects, type Project } from '@/lib/projects'
import { Cover } from './cover'

function ProjectCard({project, featured = false}: {project: Project, featured?: boolean}) {
  return <article className={featured ? 'work-card featured-work' : 'work-card compact-work'}>
    <Link className="work-link" href={'/work/' + project.slug} prefetch={false} aria-labelledby={'work-' + project.slug}>
      {featured && <Cover slug={project.slug} />}
      <div className="work-card-body">
        <p className="work-type">{project.type}</p>
        <h3 id={'work-' + project.slug}>{project.title}</h3>
        <p className="work-organization">{project.organization.name}</p>
        <p className="work-description">{project.card}</p>
        <span className="work-card-action" aria-hidden>Read case study <ArrowUpRight /></span>
      </div>
    </Link>
  </article>
}

export function Gallery() {
  return <section className="wrap section" id="projects" aria-labelledby="projects-heading" data-nosnippet="">
    <h2 id="projects-heading" className="work-heading">Selected work<span>.</span></h2>
    <div className="work-featured-grid">
      {projects.slice(0,2).map(project => <ProjectCard key={project.slug} project={project} featured />)}
    </div>
    <h3 className="more-work-heading">More case studies</h3>
    <div className="work-compact-grid">
      {projects.slice(2).map(project => <ProjectCard key={project.slug} project={project} />)}
    </div>
  </section>
}
