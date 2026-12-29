const capabilities = [
  {
    title: 'Backend APIs and data',
    description: 'Build TypeScript APIs, design database models and automate data sync and reporting.',
    tools: 'Node.js · Express · NestJS · MongoDB',
    project: {name:'Booran Sales Floor', slug:'booran-sales-floor'},
  },
  {
    title: 'Full-stack and real-time apps',
    description: 'Build installable Next.js apps with role-based access, live chat, calling and push notifications.',
    tools: 'Next.js · React · Socket.IO · WebRTC',
    project: {name:'Neximet', slug:'neximet'},
  },
  {
    title: 'AI voice and chat',
    description: 'Connect phone and chat systems to language models and automate follow-up by SMS or email.',
    tools: 'Asterisk · SIP · LLM integrations',
    project: {name:'Mia Tradie', slug:'mia-tradie'},
  },
]

export function Toolkit() {
  return <section className="wrap section" id="toolkit" aria-labelledby="capabilities-heading">
    <h2 id="capabilities-heading" className="work-heading">What I build<span>.</span></h2>
    <div className="capability-grid">
      {capabilities.map(({title,description,tools,project}) => <article className="capability" key={title}>
        <h3>{title}</h3>
        <p>{description}</p>
        <p className="capability-tools">{tools}</p>
        <a className="text-link" href={'/work/' + project.slug}><span data-nosnippet="">{project.name}</span></a>
      </article>)}
    </div>
  </section>
}
