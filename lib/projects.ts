const summaries = [
  {
    slug: 'booran-sales-floor',
    title: 'Booran Sales Floor',
    focus: 'Automotive CRM and Inventory',
    summary: 'Jawwad Kareem led development of Booran Motors’ dealership CRM and built a reporting pipeline that precomputes about 425 dashboard snapshots every 45 seconds.',
    card: 'Multi-site dealership CRM with automated lead and inventory sync. Its reporting worker precomputes about 425 dashboard snapshots every 45 seconds.',
    type: 'Automotive CRM & inventory',
    dates: 'Aug 2026 — Present',
    description: 'A sales CRM and operations dashboard that brings leads, inventory, trade-ins, SMS and email into one workspace for Booran Motors.',
    role: 'I led development and built the data integrations and three-tier reporting cache.',
    outcome: 'A background worker precomputes about 425 dashboard snapshots every 45 seconds. The API can read those reports from disk instead of calculating them for each request.',
    stack: ['Next.js', 'Express', 'MongoDB', 'Playwright', 'Cheerio', 'PM2', 'systemd', 'Nginx'],
  },
  {
    slug: 'neximet',
    title: 'Neximet',
    focus: 'Enterprise Operations and WebRTC',
    summary: 'See how Jawwad Kareem built Neximet, an installable operations portal with role-based access, Socket.IO chat, and WebRTC audio and video calling.',
    card: 'An installable workspace for HR, projects and billing, with role-based access, live chat and WebRTC audio and video calls.',
    type: 'Enterprise operations & calling',
    dates: 'Sep 2026 — Nov 2026',
    description: 'An installable workspace for HR, projects, billing and company email, with built-in chat, meetings, audio and video calls, and an AI assistant.',
    role: 'I built the Next.js and Express portal, including its live communication and notification features.',
    outcome: 'Employees and managers can run daily operations and communicate in one workspace. Clients can see project updates and documents shared with their accounts.',
    stack: ['Next.js', 'React', 'TypeScript', 'Express', 'MongoDB', 'Socket.IO', 'WebRTC', 'coTURN', 'Web Push'],
  },
  {
    slug: 'mia-tradie',
    title: 'Mia Tradie',
    focus: 'AI Voice Agent',
    summary: 'How Jawwad Kareem built an AI voice agent with Asterisk and SIP to answer calls for trades businesses and follow up by SMS or email.',
    card: 'Answers calls for trades businesses and can send an SMS or email follow-up after the call.',
    type: 'AI telephony platform',
    dates: 'Feb 2026 — Jun 2026',
    description: 'An AI voice agent that answers calls for trades businesses while teams are away on a job.',
    role: 'I built the Asterisk and SIP voice workflow, connected it to a language model, and added SMS and email follow-up.',
    outcome: 'The workflow can accept a customer request over the phone and continue the conversation after the call.',
    stack: ['Asterisk', 'SIP', 'LLMs', 'SMS', 'Email'],
  },
  {
    slug: 'flyingkiwi',
    title: 'FlyingKiwi',
    focus: 'Telecom Support Chatbot',
    summary: 'See how Jawwad Kareem developed and maintained FlyingKiwi, an Octane-connected chatbot that answers mobile network service questions.',
    card: 'Supports mobile subscribers with focused answers to service questions through an Octane-connected chatbot.',
    type: 'AI customer support chatbot',
    dates: 'Nov 2025 — Feb 2026',
    description: 'A customer support chatbot for an Octane-connected mobile network provider.',
    role: 'I developed and maintained the chatbot, with a focus on keeping replies specific to the mobile service question.',
    outcome: 'Subscribers can ask a service question and receive a focused reply with a clear next step.',
    stack: ['Conversational AI', 'Octane', 'Telecom'],
  },
  {
    slug: 'collector-car-depot',
    title: 'CollectorCarDepot',
    focus: 'NestJS Marketplace API',
    summary: 'Jawwad Kareem built the NestJS API and MongoDB vehicle data layer for CollectorCarDepot, a classic car marketplace with a React CMS.',
    card: 'A NestJS and MongoDB API for a classic car marketplace, with a React CMS for editors.',
    type: 'Classic car marketplace',
    dates: 'Sep 2025 — Oct 2025',
    description: 'A classic car marketplace with a React content management system for vehicle listings.',
    role: 'I built the NestJS backend and API layer and modeled vehicle records with Mongoose.',
    outcome: 'Editors can manage listings through the CMS while the marketplace gets its listing data from the API.',
    stack: ['NestJS', 'MongoDB', 'Mongoose', 'React'],
  },
  {
    slug: 'urdu-language-services',
    title: 'Urdu Language Services',
    focus: 'Translation, OCR and Speech Tools',
    summary: 'Jawwad Kareem’s final-year project at NED University brings Urdu translation, optical character recognition, and speech tools into one web app.',
    card: 'Translation, text recognition, text-to-speech and speech-to-text for Urdu in one web app.',
    type: 'Final year project',
    dates: 'Oct 2024 — Jun 2025',
    description: 'An Urdu language toolkit built as a final-year project at NED University of Engineering & Technology.',
    role: 'I built the Angular interface and the Node.js backend with Sequelize for database access.',
    outcome: 'One web app brings together translation, optical character recognition, text-to-speech and speech-to-text.',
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

export const projects = summaries.map((item, index) => ({...item, ...studies[index], index}))
export type Project = typeof projects[number]
