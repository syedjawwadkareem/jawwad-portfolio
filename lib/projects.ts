const summaries = [
  {
    slug: 'booran-sales-floor',
    title: 'Booran Sales Floor',
    focus: 'Automotive CRM and Inventory',
    summary: 'A multi-site CRM for Booran Motors that combines leads, vehicle stock, trade-ins and follow-ups with near-real-time dealership reporting.',
    type: 'Automotive CRM & inventory',
    dates: 'Aug 2026 — Present',
    description: 'I led development of Booran Motors’ multi-site sales CRM and operations dashboard. It syncs data from dealership systems into one workspace and uses a three-tier cache with a background worker to keep reporting responsive throughout the day.',
    stack: ['Next.js', 'Express', 'MongoDB', 'Playwright', 'Cheerio', 'PM2', 'systemd', 'Nginx'],
  },
  {
    slug: 'neximet',
    title: 'Neximet',
    focus: 'Enterprise Operations and WebRTC',
    summary: 'An installable operations portal that combines HR, project tracking, invoicing, company email, live chat, meetings and WebRTC calling.',
    type: 'Enterprise operations & calling',
    dates: 'Sep 2026 — Nov 2026',
    description: 'I built Neximet as an installable workspace for employees, managers and clients. It combines HR, attendance, payroll, project tracking, PDF invoicing and company email with live chat, meetings, WebRTC calling and an AI assistant.',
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

type StudyDetails = {
  problem: string
  audiences?: readonly (readonly [role: string, workflow: string])[]
  steps: readonly (readonly [label: string, detail: string])[]
}

const studies: readonly StudyDetails[] = [
  {
    problem: 'Dealership teams had to switch between lead, inventory, appraisal and messaging tools or wait for reports to see how a site was performing.',
    audiences: [
      ['Sales teams and managers', 'Track walk-ins and leads in Today, manage follow-ups in FLWUP, and monitor CRM performance in Pulse. Teams also handle incoming lead emails, SMS replies and campaigns.'],
      ['Dealer principals and executives', 'Use the DP dashboard to compare sales, stock history, inventory turnover, costs and engagement across dealership sites.'],
      ['Inventory and trade-in teams', 'Track vehicles synced from DealerSocket, Nextgate and VirtualYard. Manage trade-in evidence and check valuations from iAppraise.'],
    ],
    steps: [
      ['Data ingestion', 'Scheduled jobs use APIs, Playwright and Cheerio to bring records from DealerSocket, Nextgate, FLWUP, VirtualYard and Connex into the platform. IMAP and SMS integrations support lead intake and follow-up.'],
      ['Report generation', 'A dedicated PM2 worker precomputes around 425 dashboard snapshots every 45 seconds. It reuses identical MongoDB queries within each cycle and publishes results as atomic disk snapshots.'],
      ['Dashboard delivery', 'The Express API serves warm data through scoped in-memory LRU caches and reads precomputed snapshots from disk. Concurrent requests share refresh work, and updates invalidate stale data.'],
    ],
  },
  {
    problem: 'Daily work was spread across separate tools for HR, projects, billing, email and communication. Sharing work with clients also required keeping internal records private.',
    audiences: [
      ['Employees', 'Log attendance and project hours, view shifts, leave and deductions, and work on tasks. Use company email, chat, meetings and audio or video calls, with push alerts for updates.'],
      ['HR and management', 'Configure attendance and leave policies, approve adjustments, manage access to payroll and client records, post announcements and generate PDF invoices.'],
      ['Clients', 'View project updates and documents shared with their account through the client portal.'],
    ],
    steps: [
      ['Operations workflows', 'Role-based access controls who can view attendance, payroll, projects and client records. MongoDB replica-set transactions keep related writes consistent, and PDFKit generates invoices.'],
      ['Real-time communication', 'Socket.IO delivers chat and presence. WebRTC enables audio and video calls using a self-hosted coTURN relay. Web Push delivers chat, call and meeting notifications.'],
      ['PWA, mail and AI', 'A service worker provides an offline fallback. IMAP and SMTP power company email, and team members can connect AI providers and have assistant conversations that stream responses inside the portal.'],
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
]

export const script = [
  'Caller · “Can I arrange a repair for Friday?”',
  'Voice agent · “I can pass that on. Can we text you at this number?”',
  'SMS · “We received your request for Friday and will confirm a time.”',
]


export const projects = summaries.map((item, index) => ({...item, ...studies[index], index}))
export type Project = typeof projects[number]
