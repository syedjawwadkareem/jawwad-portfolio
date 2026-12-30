export const email = 'karimjawwad09@gmail.com'
export const github = 'https://github.com/syedjawwadkareem'
export const linkedin = 'https://www.linkedin.com/in/jawwad-kareem-07aa63288/'
export const resume = '/Jawwad-Kareem-Resume.pdf'
const givenName = 'Jawwad'
const familyName = 'Kareem'

export const profile = {
  name: `${givenName} ${familyName}`,
  givenName,
  familyName,
  role: 'Software Engineer',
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
    title: 'Backend APIs and data',
    description: 'Build REST and SOAP integrations, design database models, and automate data sync and reporting.',
    skills: ['Node.js', 'Express', 'NestJS', 'MongoDB', 'Python', 'FastAPI', 'REST APIs', 'SOAP APIs'],
    project: {name:'Booran Sales Floor', slug:'booran-sales-floor'},
  },
  {
    title: 'Full-stack and real-time apps',
    description: 'Build installable React and Next.js apps with role-based access, live chat, calling and push notifications.',
    skills: ['TypeScript', 'JavaScript', 'Next.js', 'React', 'Socket.IO', 'WebRTC', 'coTURN', 'Web Push'],
    project: {name:'Neximet Portal', slug:'neximet'},
  },
  {
    title: 'AI voice and chat',
    description: 'Build AI voice and calling workflows with booking capture, knowledge bases, structured call outputs, and SMS or email follow-up.',
    skills: ['OpenAI Realtime', 'Asterisk ARI', 'SIP', 'IVR', 'Enfonica', 'Grok'],
    project: {name:'Voxa', slug:'voxa'},
  },
]

export const pages = [
  ['Home', 'home'], ['Work', 'projects'], ['Experience', 'experience'], ['About', 'about'],
] as const
