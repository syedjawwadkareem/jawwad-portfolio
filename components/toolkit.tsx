const capabilities = [
  {
    title: 'Backend APIs and data',
    description: 'Build REST and SOAP integrations, design database models, and automate data sync and reporting.',
    tools: 'Node.js · Express · NestJS · MongoDB · Python · FastAPI',
    project: {name:'Booran Sales Floor', slug:'booran-sales-floor'},
  },
  {
    title: 'Full-stack and real-time apps',
    description: 'Build installable Next.js apps with role-based access, live chat, calling and push notifications.',
    tools: 'TypeScript · Next.js · React · Socket.IO · WebRTC',
    project: {name:'Neximet Portal', slug:'neximet'},
  },
  {
    title: 'AI voice and chat',
    description: 'Build AI calling workflows with booking capture, knowledge bases, structured outputs, and follow-up by SMS or email.',
    tools: 'OpenAI Realtime · Asterisk ARI · SIP · Enfonica',
    project: {name:'Voxa', slug:'voxa'},
  },
]

export function Toolkit() {
  return <section className="wrap section" id="toolkit" aria-labelledby="capabilities-heading">
    <h2 id="capabilities-heading" className="work-heading">Technical skills<span>.</span></h2>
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
