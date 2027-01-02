import { capabilities } from '@/lib/profile'

export function Toolkit() {
  return <section className="wrap section" id="toolkit" aria-labelledby="capabilities-heading">
    <h2 id="capabilities-heading" className="work-heading">Technical skills<span>.</span></h2>
    <div className="capability-grid">
      {capabilities.map(({title,description,skills,project}) => <article className="capability" key={title}>
        <h3>{title}</h3>
        <p>{description}</p>
        <p className="capability-tools">{skills.join(' · ')}</p>
        {project && <a className="text-link" href={'/work/' + project.slug}><span data-nosnippet="">{project.name}</span></a>}
      </article>)}
    </div>
  </section>
}
