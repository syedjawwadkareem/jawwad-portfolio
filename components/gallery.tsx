import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { projects, type Project } from '@/lib/projects'

function ProjectCard({project, featured = false}: {project: Project, featured?: boolean}) {
  const Heading = featured ? 'h3' : 'h4'
  const headingId = 'work-' + project.slug
  return <article className={featured ? 'work-card featured-work' : 'work-card compact-work'} data-project={project.slug}>
    <Link className="work-link" href={'/work/' + project.slug} prefetch={false} aria-labelledby={headingId}>
      <div className="work-card-body">
        <p className="work-type">{project.type}</p>
        <Heading className="work-title" id={headingId}>{project.title}</Heading>
        <p className="work-organization">{project.organization.name}</p>
        <p className="work-description">{project.card}</p>
      </div>
      <div className="work-card-footer">
        {featured && <span className="work-tools">{project.stack.slice(0, 3).join(' · ')}</span>}
        <span className="work-card-action" aria-hidden>
          Read case study <span className="work-arrow"><ArrowUpRight /></span>
        </span>
      </div>
    </Link>
  </article>
}

export function Gallery() {
  return <section className="wrap section" id="projects" aria-labelledby="projects-heading" data-nosnippet="">
    <h2 id="projects-heading" className="work-heading">Selected work<span>.</span></h2>
    <div className="work-featured-grid">
      {projects.filter(project => project.featured).map(project => <ProjectCard key={project.slug} project={project} featured />)}
    </div>
    <h3 className="more-work-heading">More case studies</h3>
    <div className="work-compact-grid">
      {projects.filter(project => !project.featured).map(project => <ProjectCard key={project.slug} project={project} />)}
    </div>
  </section>
}
