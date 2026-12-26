const summaries = [
  {
    slug: 'booran-sales-floor',
    title: 'Booran Sales Floor',
    focus: 'Automotive CRM and Inventory',
    summary: 'An automotive CRM and inventory platform with scheduled integrations and three-tier caching for multi-site dealership reporting.',
    type: 'Automotive CRM & inventory',
    dates: 'Aug 2026 — Present',
    description: 'I led development of a multi-site dealership platform for leads, stock, trade-ins and sales reporting. The Next.js frontend and Express API bring data from multiple MongoDB databases into one workflow for dealership teams.',
    stack: ['Next.js', 'Express', 'MongoDB', 'Playwright', 'Cheerio', 'PM2', 'systemd', 'Nginx'],
  },
  {
    slug: 'neximet',
    title: 'Neximet',
    focus: 'Enterprise Operations and WebRTC',
    summary: 'A Next.js operations portal with role-based access, offline support, Socket.IO chat and WebRTC audio and video calling.',
    type: 'Enterprise operations & calling',
    dates: 'Sep 2026 — Nov 2026',
    description: 'I built a Next.js and Express progressive web app for staff and clients. It brings HR, attendance, payroll, projects, time logs, invoicing and mail together with chat, meetings and an AI assistant.',
    stack: ['Next.js', 'React', 'TypeScript', 'Express', 'MongoDB', 'Socket.IO', 'WebRTC', 'coTURN', 'Web Push'],
  },
  {
    slug: 'mia-tradie',
    title: 'Mia Tradie',
    focus: 'AI Voice Agent',
    summary: 'How Jawwad Kareem built an AI voice agent with Asterisk and SIP to answer calls for trades businesses and follow up by SMS or email.',
    type: 'AI telephony platform',
    dates: 'Feb 2026 — Jun 2026',
    description: 'I built a voice platform that answers customer calls and follows up by text or email. Asterisk and SIP handle the telephone connection, while a language model handles the conversation.',
    stack: ['Asterisk', 'SIP', 'LLMs', 'SMS', 'Email'],
  },
  {
    slug: 'flyingkiwi',
    title: 'FlyingKiwi',
    focus: 'Telecom Support Chatbot',
    summary: 'Explore the AI support chatbot Jawwad Kareem built for a mobile network provider using Octane, from subscriber questions to focused service answers.',
    type: 'AI customer support chatbot',
    dates: 'Nov 2025 — Feb 2026',
    description: 'I developed and maintained a support chatbot for a mobile network provider connected to Octane. I focused on keeping answers short and specific to the customer’s mobile service question.',
    stack: ['Conversational AI', 'Octane', 'Telecom'],
  },
  {
    slug: 'collector-car-depot',
    title: 'CollectorCarDepot',
    focus: 'NestJS Marketplace API',
    summary: 'How Jawwad Kareem built a classic car marketplace with a NestJS API, MongoDB vehicle records, Mongoose models and a React interface for editors.',
    type: 'Classic car marketplace',
    dates: 'Sep 2025 — Oct 2025',
    description: 'I built a marketplace for classic cars, with a React content management system for managing listings. I used NestJS for the backend and Mongoose to model vehicle data in MongoDB.',
    stack: ['NestJS', 'MongoDB', 'Mongoose', 'React'],
  },
  {
    slug: 'urdu-language-services',
    title: 'Urdu Language Services',
    focus: 'Node.js and Angular',
    summary: 'Jawwad Kareem’s final year project at NED University brings Urdu language tools into one web app using Angular, Node.js and Sequelize.',
    type: 'Final year project',
    dates: 'Oct 2024 — Jun 2025',
    description: 'For my final year at NED University, I built one web application for Urdu translation, optical character recognition, text-to-speech and speech-to-text. I used Angular for the interface and Node.js with Sequelize for the backend and database access.',
    stack: ['Node.js', 'Angular', 'Sequelize'],
  },
]

const studies = [
  {
    problem: 'Dealership teams need a current view of leads, vehicle stock and sales to make decisions throughout the day.',
    steps: [
      ['Data ingestion', 'Scheduled jobs use APIs, Playwright and Cheerio to bring records from DealerSocket, Nextgate, FLWUP, VirtualYard and Connex into the platform. IMAP and SMS integrations support lead intake and follow-up.'],
      ['Report generation', 'A dedicated PM2 worker precomputes around 425 dashboard snapshots every 45 seconds. It reuses identical MongoDB queries within each cycle and publishes results as atomic disk snapshots.'],
      ['Dashboard delivery', 'The Express API serves warm data through scoped in-memory LRU caches and reads precomputed snapshots from disk. Concurrent requests share refresh work, and updates invalidate stale data.'],
    ],
  },
  {
    problem: 'Teams across departments need shared workflows and built-in communication, with permissions that protect payroll and other sensitive records.',
    steps: [
      ['Operations workflows', 'Role-based access controls who can view attendance, payroll, projects and client records. MongoDB replica-set transactions keep related writes consistent, and PDFKit generates invoices.'],
      ['Real-time communication', 'Socket.IO delivers chat and presence. WebRTC enables audio and video calls using a self-hosted coTURN relay. Web Push delivers chat, call and meeting notifications.'],
      ['PWA, mail and AI', 'A service worker provides an offline fallback. IMAP and SMTP power the built-in email client, and the AI assistant streams responses using server-sent events.'],
    ],
  },
  {
    problem: 'A customer calls a trades business while the team is out on a job. The call needs an answer and a way to follow up.',
    steps: [
      ['Phone call', 'Asterisk handles the call over SIP and connects the caller to the voice service.'],
      ['Voice agent', 'The language model interprets the request and responds during the call.'],
      ['Follow-up', 'The call workflow can trigger a text message or email so the conversation continues after the caller hangs up.'],
    ],
  },
  {
    problem: 'Mobile subscribers need quick answers to service questions without having to sift through unrelated instructions.',
    steps: [
      ['Question', 'The subscriber asks a mobile service question through FlyingKiwi.'],
      ['Support bot', 'The chatbot handles the request in the context of a mobile network provider that uses Octane.'],
      ['Response', 'I focused the reply on the specific service question so the customer has a clear next step.'],
    ],
  },
  {
    problem: 'A classic car marketplace needs to serve browsers and give a separate team control over the vehicle listings.',
    steps: [
      ['React CMS', 'Editors work with listing details in the content management interface.'],
      ['NestJS API', 'The API separates listing operations from the React interface and provides data for the marketplace.'],
      ['MongoDB', 'Mongoose defines a consistent shape for the vehicle records stored in MongoDB.'],
    ],
  },
  {
    problem: 'Urdu language tools are spread across different services. My final year project brought those tools into a shared interface.',
    steps: [
      ['Angular', 'One web interface lets a user choose a language service and provide Urdu text.'],
      ['Node.js', 'The backend handles service requests independently of the interface.'],
      ['Sequelize', 'The data layer uses Sequelize models to keep database operations separate from the service logic.'],
    ],
  },
] as const

export const script = [
  'Caller · “Can I arrange a repair for Friday?”',
  'Voice agent · “I can pass that on. Can we text you at this number?”',
  'SMS · “We received your request for Friday and will confirm a time.”',
]


export const projects = summaries.map((item, index) => ({...item, ...studies[index], index}))
export type Project = typeof projects[number]
