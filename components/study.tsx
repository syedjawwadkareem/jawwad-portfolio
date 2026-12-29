import { Cover } from './cover'
import { VoiceExample } from './voice-example'
import type { Project } from '@/lib/projects'

export default function Study({project}: {project: Project}) {
  return <article className="case-content">
    <div className="case-intro">
      <p className="dates">{project.type} · {project.dates}</p>
      <h1>{project.title}</h1>
      <p className="case-lede">{project.description}</p>
      <dl className="case-credits">
        <div><dt>{project.organization.label}</dt><dd>{project.organization.name}</dd></div>
        {project.client && <div><dt>Client</dt><dd>{project.client}</dd></div>}
      </dl>
    </div>
    <div className="case-facts">
      <section aria-labelledby="case-role">
        <h2 id="case-role">My role</h2>
        <p>{project.role}</p>
      </section>
      <section aria-labelledby="case-outcome">
        <h2 id="case-outcome">What it delivers</h2>
        <p>{project.outcome}</p>
      </section>
    </div>
    <Cover slug={project.slug}/>
    <section className="case-section" aria-labelledby="case-problem">
      <h2 id="case-problem">The problem</h2>
      <p>{project.problem}</p>
    </section>
    {project.audiences && <section className="case-section project-audiences" aria-labelledby="project-audiences-heading">
      <h2 id="project-audiences-heading">Who uses it</h2>
      <dl>
        {project.audiences.map(([role, workflow]) => <div key={role}>
          <dt>{role}</dt>
          <dd>{workflow}</dd>
        </div>)}
      </dl>
    </section>}
    <section className="case-section" aria-labelledby="case-steps">
      <h2 id="case-steps">How it works</h2>
      <ol className="case-steps">
        {project.steps.map(([label, detail]) => <li key={label}>
          <h3>{label}</h3>
          <p>{detail}</p>
        </li>)}
      </ol>
    </section>
    {project.slug === 'mia-tradie' && <VoiceExample />}
    <section className="case-section" aria-labelledby="case-stack">
      <h2 id="case-stack">Technology</h2>
      <ul className="tags">{project.stack.map(tag => <li key={tag}>{tag}</li>)}</ul>
    </section>
  </article>
}
