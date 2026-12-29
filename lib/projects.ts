import { profile } from './profile'

const company = {label:'Company', name:profile.company}
const university = {label:'University', name:profile.education.university}

const summaries = [
  {
    slug: 'neximet',
    title: 'Neximet Portal',
    featured: true,
    organization: company,
    card: 'An installable workspace for HR, attendance, payroll, invoicing, and projects, with live chat and WebRTC calling.',
    type: 'Enterprise operations & calling',
    dates: 'Sep 2026 — Nov 2026',
    description: 'An installable Next.js and Express workspace for HR, attendance, payroll, invoicing, projects, and company email, with built-in chat, meetings, calling, and an AI assistant.',
    role: 'I brought HR and project workflows into one portal, built Web Push workers, and integrated Socket.IO chat, WebRTC calling through coTURN, and company email.',
    outcome: 'Employees and managers can run daily operations and communicate in one workspace. Clients can see project updates and documents shared with their accounts.',
    stack: ['Next.js', 'WebRTC', 'Socket.IO', 'React', 'TypeScript', 'Express', 'MongoDB', 'coTURN', 'Web Push'],
  },
  {
    slug: 'voxa',
    title: 'Voxa',
    featured: true,
    organization: {label:'Affiliation', name:'Personal project'},
    card: 'A multi-tenant AI contact center and CRM with browser calling, live coaching, outbound campaigns, and usage-based billing.',
    type: 'AI contact center & CRM',
    dates: 'Jul 2026 — Present',
    description: 'A contact center workspace that puts agents, leads, calls, AI agent configuration, and usage reporting in one place.',
    role: 'I implemented SIP and WebRTC calling, Asterisk ARI supervisor coaching, and outbound IVR retries in the Next.js and Express CRM. I also integrated AI agents and added usage-based billing.',
    outcome: 'Supervisors can coach agents on live calls, IVR campaigns can retry outbound attempts, and AI agents use knowledge bases and return structured call outputs. Usage is tracked by tenant for billing.',
    stack: ['Next.js', 'Asterisk ARI', 'SIP', 'React', 'TypeScript', 'Express', 'MongoDB', 'WebRTC', 'JsSIP'],
  },
  {
    slug: 'booran-sales-floor',
    title: 'Booran Sales Floor',
    featured: true,
    organization: company,
    client: 'Booran Motors',
    card: 'Multi-site dealership CRM with automated lead and inventory sync. Its reporting worker precomputes 425 dashboard snapshots every 45 seconds.',
    type: 'Automotive CRM & inventory',
    dates: 'Aug 2026 — Present',
    description: 'A sales CRM and operations dashboard that brings leads, inventory, trade-ins, SMS and email into one workspace for Booran Motors.',
    role: 'I led the dealership integrations using REST APIs and scheduled Playwright and Cheerio jobs, and built a three-tier reporting cache for the MongoDB-backed CRM.',
    outcome: 'The reporting system publishes 425 dashboard snapshots every 45 seconds across 15+ scheduled jobs. The API can serve precomputed reports from disk.',
    stack: ['Next.js', 'Express', 'MongoDB', 'Playwright', 'Cheerio', 'PM2', 'systemd', 'Nginx'],
  },
  {
    slug: 'mia-tradie',
    title: 'Mia Tradie',
    organization: company,
    card: 'Turns missed calls into booking requests with an AI voice agent and sends call summaries by SMS or email.',
    type: 'AI telephony platform',
    dates: 'Feb 2026 — Jun 2026',
    description: 'A missed-call booking workflow for trades businesses that are often away from the phone while on a job.',
    role: 'I connected Enfonica and Asterisk SIP to OpenAI Realtime for the live booking conversation and built the SMS and email summary workflow.',
    outcome: 'The agent can capture a customer’s booking request over the phone and send the trades team a summary to follow up.',
    stack: ['NestJS', 'Enfonica', 'Asterisk ARI', 'SIP', 'OpenAI Realtime', 'SMS', 'Email'],
  },
  {
    slug: 'flyingkiwi',
    title: 'FlyingKiwi',
    organization: company,
    card: 'A telecom self-service portal for SIM and eSIM purchases, number porting, plan changes, and AI-assisted support.',
    type: 'Telecom self-service platform',
    dates: 'Nov 2025 — Feb 2026',
    description: 'A Next.js customer portal that connects telecom purchases and account changes to an Octane-backed mobile service.',
    role: 'I built the Next.js and NestJS portal for SIM and eSIM purchases, number porting, and plan changes through Octane SOAP APIs. I added OTP verification, eSIM QR delivery, and AI support with email escalation.',
    outcome: 'Customers can buy an eSIM or physical SIM, bring their number, change plans, and get help through the same portal.',
    stack: ['Next.js', 'React', 'NestJS', 'Octane SOAP APIs', 'Grok', 'Email'],
  },
  {
    slug: 'collector-car-depot',
    title: 'CollectorCarDepot',
    organization: company,
    card: 'Listing drafts, publishing, and S3 media uploads for a classic car marketplace with a Next.js storefront and React CMS.',
    type: 'Classic car marketplace',
    dates: 'Sep 2025 — Oct 2025',
    description: 'A classic car marketplace with a Next.js storefront, a React CMS for editors, and a separate listing API.',
    role: 'I built NestJS and Mongoose APIs for vehicle drafts, publishing, and AWS S3 media uploads.',
    outcome: 'Editors can prepare listings and media before publishing them for shoppers to browse. Vehicle detail pages include an enquiry form.',
    stack: ['NestJS', 'MongoDB', 'Mongoose', 'AWS S3', 'Next.js', 'React'],
  },
  {
    slug: 'urdu-language-services',
    title: 'Urdu Language Services',
    organization: university,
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

const studies: Record<string, StudyDetails> = {
  'booran-sales-floor': {
    problem: 'Dealership teams had to switch between lead, inventory, appraisal and messaging tools or wait for reports to see how a site was performing.',
    audiences: [
      ['Sales teams and managers', 'Track walk-ins and leads in Today, manage follow-ups in FLWUP, and monitor CRM performance in Pulse. Teams also handle incoming lead emails, SMS replies and campaigns.'],
      ['Dealer principals and executives', 'Use the DP dashboard to compare sales, stock history, inventory turnover, costs and engagement across dealership sites.'],
      ['Inventory and trade-in teams', 'Track vehicles synced from DealerSocket, Nextgate and VirtualYard. Manage trade-in evidence and check valuations from iAppraise.'],
    ],
    steps: [
      ['Data ingestion', 'Scheduled jobs use APIs, Playwright and Cheerio to bring records from DealerSocket, Nextgate, FLWUP, VirtualYard and Connex into the platform. IMAP and SMS integrations support lead intake and follow-up.'],
      ['Report generation', 'A worker managed by PM2 precomputes 425 dashboard snapshots every 45 seconds. It reuses identical MongoDB query results within each cycle and writes the reports as atomic disk snapshots.'],
      ['Dashboard delivery', 'The Express API serves warm data through scoped in-memory LRU caches and reads precomputed snapshots from disk. Concurrent requests share refresh work, and updates invalidate stale data.'],
    ],
  },
  voxa: {
    problem: 'Contact center teams need a shared view of leads and calls while supervisors coach agents and operators manage AI calling workflows.',
    steps: [
      ['Calling and coaching', 'The browser dialer uses SIP and WebRTC for calls. Asterisk ARI supports supervisor whisper coaching during a call.'],
      ['Campaigns and AI agents', 'Outbound IVR campaigns track attempts and retry calls. AI agents use configurable knowledge bases and collect structured call outputs.'],
      ['Tenant usage', 'Company workspaces track calling and AI usage for usage-based billing and reporting.'],
    ],
  },
  neximet: {
    problem: 'Daily work was spread across separate tools for HR, projects, billing, email and communication. Sharing work with clients also required keeping internal records private.',
    audiences: [
      ['Employees', 'Log attendance and project hours, view shifts, leave and deductions, and work on tasks. Use company email, chat, meetings and audio or video calls, with push alerts for updates.'],
      ['HR and management', 'Configure attendance and leave policies, approve adjustments, manage access to payroll and client records, post announcements and generate PDF invoices.'],
      ['Clients', 'View project updates and documents shared with their account through the client portal.'],
    ],
    steps: [
      ['Operations workflows', 'Role-based access controls who can view attendance, payroll, projects and client records. MongoDB replica-set transactions keep related writes consistent, and PDFKit generates invoices.'],
      ['Real-time communication', 'Socket.IO delivers chat and presence. WebRTC enables audio and video calling through coTURN, and Web Push workers check for pending alerts every 15–20 seconds.'],
      ['File uploads', 'Multer handles uploads, and Sharp processes uploaded images.'],
      ['PWA, mail and AI', 'A service worker provides an offline fallback. IMAP and SMTP power company email, and team members can connect AI providers and have assistant conversations that stream responses inside the portal.'],
    ],
  },
  'mia-tradie': {
    problem: 'A customer calls a trades business while the team is out on a job. The call needs an answer and a way to follow up.',
    steps: [
      ['Missed-call routing', 'Enfonica routes calls into the Asterisk SIP workflow when a trades business misses a call.'],
      ['Booking capture', 'OpenAI Realtime handles the voice conversation and captures the customer’s booking request.'],
      ['Follow-up summary', 'The call workflow can send the trades team an SMS or email summary for follow-up.'],
    ],
  },
  flyingkiwi: {
    problem: 'Mobile customers need a way to buy or activate a SIM, transfer their number, or change plans without opening a support ticket for each step.',
    steps: [
      ['Choose a service', 'The Next.js portal handles plan selection, SIM and eSIM purchases, number porting, and plan changes.'],
      ['Verify and provision', 'NestJS connects customer and order workflows to Octane SOAP APIs. OTP verifies customers and eSIM users receive an activation QR code.'],
      ['Support and escalation', 'A Grok-powered chatbot handles service questions, with email escalation when a human needs to follow up.'],
    ],
  },
  'collector-car-depot': {
    problem: 'A classic car marketplace needs to serve browsers and give a separate team control over the vehicle listings.',
    steps: [
      ['Drafts in the CMS', 'Editors create, review, and update vehicle drafts in the React CMS before publishing.'],
      ['Listings and media', 'The NestJS API models listing data in MongoDB with Mongoose and uploads vehicle media to AWS S3.'],
      ['Public storefront', 'The Next.js storefront presents published vehicle listings, vehicle detail pages, and enquiry forms.'],
    ],
  },
  'urdu-language-services': {
    problem: 'Urdu language tools are spread across different services. My final year project brought those tools into a shared interface.',
    steps: [
      ['Angular', 'One web interface lets a user choose a language service and provide Urdu text.'],
      ['Node.js', 'The backend handles service requests independently of the interface.'],
      ['Sequelize', 'The data layer uses Sequelize models to keep database operations separate from the service logic.'],
    ],
  },
}

export const projects = summaries.map((item, index) => ({...item, ...studies[item.slug], index}))
export type Project = typeof projects[number]
