const summaries = [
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
    description: 'For my final year at NED University, I brought Urdu language services together in a single web application. I used Angular for the interface and Node.js with Sequelize for the backend and database access.',
    stack: ['Node.js', 'Angular', 'Sequelize'],
  },
]

const studies = [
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
