export const email = 'karimjawwad09@gmail.com'
export const githubHandle = 'syedjawwadkareem'
export const github = `https://github.com/${githubHandle}`
export const linkedin = 'https://www.linkedin.com/in/jawwad-kareem-07aa63288/'
export const resume = '/Jawwad-Kareem-Resume.pdf'
const givenName = 'Jawwad'
const familyName = 'Kareem'

export const profile = {
  name: `${givenName} ${familyName}`,
  givenName,
  familyName,
  role: 'Software Engineer',
  headline: 'Full-Stack Software Engineer',
  company: 'MAC World Technology',
  location: {city:'Karachi', country:'Pakistan'},
  education: {
    university: 'NED University of Engineering & Technology',
    shortName: 'NED University',
    degree: 'Bachelor of Engineering in Computer Systems Engineering',
  },
} as const

export const capabilities = [
  {
    title: 'Backend development',
    description: 'I design REST APIs, integrate SOAP services and use database transactions to keep related records in sync.',
    skills: ['Node.js', 'Express.js', 'NestJS', 'REST APIs', 'SOAP', 'MongoDB', 'PostgreSQL', 'Redis'],
    project: {name:'Booran Sales Floor', slug:'booran-sales-floor'},
  },
  {
    title: 'Real-time web apps',
    description: 'I build progressive web apps where teams can chat, make video calls and receive push notifications.',
    skills: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Socket.IO', 'WebRTC', 'coTURN', 'Web Push'],
    project: {name:'Neximet Portal', slug:'neximet'},
  },
  {
    title: 'AI voice agents',
    description: 'I connect phone systems to AI agents that take booking requests and send staff a summary by SMS or email.',
    skills: ['OpenAI Realtime', 'Asterisk', 'SIP', 'IVR', 'JsSIP', 'Enfonica', 'Grok'],
    project: {name:'Mia Tradie', slug:'mia-tradie'},
  },
  {
    title: 'Data automation',
    description: 'I automate scheduled imports from external systems and cache reports so teams can open them without rerunning database queries.',
    skills: ['Python', 'FastAPI', 'Playwright', 'Cheerio'],
  },
  {
    title: 'Cloud and deployment',
    description: 'I deploy Node.js services on Linux, manage background jobs and use Amazon S3 for media storage.',
    skills: ['Docker', 'Linux', 'Nginx', 'PM2', 'systemd', 'CI/CD', 'AWS S3'],
  },
  {
    title: 'Salesforce development',
    description: 'At CloudJunction Advisors, I built Salesforce features and configured roles and permissions for users.',
    skills: ['Salesforce', 'Apex', 'Lightning Web Components'],
  },
]

export const pages = [
  ['Home', 'home'], ['Work', 'projects'], ['Experience', 'experience'], ['About', 'about'],
] as const
