'use client'

import {useState} from 'react'
import {
  siAsterisk, siCheerio, siDocker, siExpress, siMongodb, siNestjs, siNextdotjs,
  siNginx, siNodedotjs, siPm2, siPostgresql, siReact, siRedis, siSocketdotio,
  siTailwindcss, siTypescript, siWebrtc,
} from 'simple-icons/icons'

const groups: Record<string, [string, {path:string} | string, string][]> = {
  Backend: [
    ['Node.js', siNodedotjs, 'JavaScript services and the backend of my Urdu language platform.'],
    ['NestJS', siNestjs, 'Structured APIs for listing classic cars on CollectorCarDepot.'],
    ['Express', siExpress, 'HTTP endpoints for mobile and web applications at MAC World Technology.'],
    ['TypeScript', siTypescript, 'Type-safe application logic across APIs and web interfaces.'],
  ],
  Frontend: [
    ['Next.js', siNextdotjs, 'Application framework for Booran Sales Floor and Neximet.'],
    ['React', siReact, 'Interactive dashboards, operations workflows and content management.'],
    ['Tailwind CSS', siTailwindcss, 'Responsive interface styling for Neximet.'],
    ['PWA', 'PWA', 'Service-worker caching and an offline fallback for Neximet.'],
  ],
  Data: [
    ['MongoDB', siMongodb, 'Multi-database reporting for Booran and replica-set transactions in Neximet.'],
    ['PostgreSQL', siPostgresql, 'Relational data, constraints and SQL queries. I also work with MySQL and Prisma.'],
    ['Redis', siRedis, 'In-memory data storage and caching.'],
    ['LRU & snapshots', 'LRU', 'In-memory LRU caching, atomic snapshots and query memoization for Booran reporting.'],
  ],
  'Real-time': [
    ['Socket.IO', siSocketdotio, 'Real-time chat and presence in Neximet.'],
    ['WebRTC', siWebrtc, 'Browser-to-browser audio and video calling.'],
    ['coTURN', 'TURN', 'Self-hosted STUN and TURN relay for Neximet calls.'],
    ['Web Push', 'Push', 'Notifications for chat messages, calls and meetings.'],
  ],
  Automation: [
    ['Playwright', 'PW', 'Browser automation and scheduled dealership data ingestion.'],
    ['Cheerio', siCheerio, 'Parsing HTML from inventory and lead sources.'],
    ['IMAP / SMTP', 'Mail', 'Lead ingestion for Booran and a built-in mail client for Neximet.'],
    ['systemd', 'Jobs', 'Scheduled sync jobs and integration maintenance on Linux.'],
  ],
  'Voice & AI': [
    ['Asterisk', siAsterisk, 'Phone call handling for Mia Tradie.'],
    ['SIP', 'SIP', 'Call signaling between phone systems and the voice service.'],
    ['OpenAI', 'AI', 'Language model integration for conversational applications.'],
    ['Grok', 'Grok', 'Language model integration for AI chatbots.'],
  ],
  Cloud: [
    ['AWS', 'AWS', 'Cloud deployment and S3 object storage.'],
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
        {typeof icon === 'string' ? <b aria-hidden>{icon}</b> : <svg aria-hidden viewBox="0 0 24 24"><path d={icon.path}/></svg>}
        {label}
      </button>)}
    </div>
    <p className="tech-note" aria-live="polite"><span key={items[selected][0]}>{items[selected][2]}</span></p>
  </div>
}
