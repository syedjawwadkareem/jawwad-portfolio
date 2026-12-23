'use client'

import {useState} from 'react'
import {siNodedotjs, siNestjs, siExpress, siJavascript, siPrisma, siMongodb, siPostgresql, siMysql, siAsterisk, siDocker, siNginx, siPm2} from 'simple-icons/icons'

const groups: Record<string, [string, {path:string} | null, string][]> = {
  Backend: [
    ['Node.js', siNodedotjs, 'JavaScript services and the backend of my Urdu language platform.'],
    ['NestJS', siNestjs, 'Structured APIs for listing classic cars on CollectorCarDepot.'],
    ['Express', siExpress, 'HTTP endpoints for mobile and web applications at MAC World Technology.'],
    ['JavaScript', siJavascript, 'Application logic across web interfaces and Node.js services.'],
  ],
  Data: [
    ['MongoDB', siMongodb, 'Vehicle listings stored as documents and modeled with Mongoose.'],
    ['PostgreSQL', siPostgresql, 'Relational data, constraints and SQL queries.'],
    ['MySQL', siMysql, 'Persistent application data and relational schemas.'],
    ['Prisma', siPrisma, 'Schema modeling and type-safe database access.'],
  ],
  'Voice & AI': [
    ['Asterisk', siAsterisk, 'Phone call handling for Mia Tradie.'],
    ['SIP', null, 'Call signaling between phone systems and the voice service.'],
    ['OpenAI', null, 'Language model integration for conversational applications.'],
    ['Grok', null, 'Language model integration for AI chatbots.'],
  ],
  Cloud: [
    ['AWS', null, 'Cloud deployment and S3 object storage.'],
    ['Docker', siDocker, 'Containerized application environments.'],
    ['Nginx', siNginx, 'Reverse proxy configuration and HTTPS for deployed services.'],
    ['PM2', siPm2, 'Node.js process management on virtual private servers.'],
  ],
}

export function Toolkit() {
  const [category,setCategory] = useState('Backend')
  const [selected,select] = useState(0)
  const items = groups[category]
  return <div className="toolkit" id="toolkit" aria-label="Technology stack">
    <div className="categories" role="group" aria-label="Filter technologies">
      {Object.keys(groups).map(name=><button key={name} aria-pressed={category===name} onClick={()=>{setCategory(name); select(0)}}>{name}</button>)}
    </div>
    <div className="technologies">
      {items.map(([label,icon],i)=><button aria-pressed={selected===i} key={label} onClick={()=>select(i)}>
        {icon ? <svg aria-hidden viewBox="0 0 24 24"><path d={icon.path}/></svg> : <b aria-hidden>{label==='OpenAI'?'AI':label}</b>}
        {label}
      </button>)}
    </div>
    <p className="tech-note" aria-live="polite"><span key={items[selected][0]}>{items[selected][2]}</span></p>
  </div>
}
