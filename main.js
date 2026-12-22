const projects = [
  {
    title: 'Mia Tradie',
    type: 'AI telephony platform',
    dates: 'Feb 2026 — Jun 2026',
    description: 'I built a voice platform that answers customer calls and follows up by text or email. Asterisk and SIP handle the telephone connection, while a language model handles the conversation.',
    stack: ['Asterisk', 'SIP', 'LLMs', 'SMS', 'Email'],
  },
  {
    title: 'FlyingKiwi',
    type: 'AI customer support chatbot',
    dates: 'Nov 2025 — Feb 2026',
    description: 'I developed and maintained a support chatbot for a mobile network provider connected to Octane. I focused on keeping answers short and specific to the customer’s mobile service question.',
    stack: ['Conversational AI', 'Octane', 'Telecom'],
  },
  {
    title: 'CollectorCarDepot',
    type: 'Classic car marketplace',
    dates: 'Sep 2025 — Oct 2025',
    description: 'I built a marketplace for classic cars, with a React content management system for managing listings. I used NestJS for the backend and Mongoose to model vehicle data in MongoDB.',
    stack: ['NestJS', 'MongoDB', 'Mongoose', 'React'],
  },
  {
    title: 'Urdu Language Services',
    type: 'Final year project',
    dates: 'Oct 2024 — Jun 2025',
    description: 'For my final year at NED University, I brought Urdu language services together in a single web application. I used Angular for the interface and Node.js with Sequelize for the backend and database access.',
    stack: ['Node.js', 'Angular', 'Sequelize'],
  },
]

const gallery = document.querySelector('.projects')
const dialog = document.querySelector('dialog')

function openProject(project, index) {
  dialog.querySelector('.cover').dataset.art = index
  dialog.querySelector('.dates').textContent = project.dates
  dialog.querySelector('h2').textContent = project.title
  dialog.querySelector('.description').textContent = project.description
  dialog.querySelector('.tags').replaceChildren(...project.stack.map(tech => {
    const item = document.createElement('li')
    item.textContent = tech
    return item
  }))
  dialog.showModal()
  dialog.scrollTop = 0
}

projects.forEach((project, index) => {
  const button = document.createElement('button')
  button.className = 'project'
  button.setAttribute('aria-haspopup', 'dialog')
  button.innerHTML = `
    <span class="cover" data-art="${index}"></span>
    <span class="title">${project.title}</span>
    <span class="type">${project.type}</span>
    <span class="open"><svg aria-hidden="true"><use href="#diagonal"/></svg></span>
  `
  button.addEventListener('click', () => openProject(project, index))
  gallery.append(button)
})

dialog.addEventListener('click', event => {
  if (event.target !== dialog) return
  const rect = dialog.getBoundingClientRect()
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) dialog.close()
})

const switches = document.querySelectorAll('[data-view]')
switches.forEach(button => button.addEventListener('click', () => {
  gallery.dataset.layout = button.dataset.view
  switches.forEach(item => item.setAttribute('aria-pressed', item === button))
}))

const menu = document.querySelector('#menu')
const nav = document.querySelector('nav')
function setMenu(open) {
  nav.classList.toggle('visible', open)
  menu.setAttribute('aria-expanded', open)
}
menu.addEventListener('click', () => {
  const opening = !nav.classList.contains('visible')
  setMenu(opening)
  if (opening) nav.querySelector('a').focus()
})
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('visible')) {
    setMenu(false)
    menu.focus()
  }
})
document.querySelector('header').addEventListener('focusout', event => {
  if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false)
})

const links = [...nav.querySelectorAll('a')]
const sections = links.map(link => document.querySelector(link.hash))
function highlightSection() {
  const current = sections.findLastIndex(section => section.getBoundingClientRect().top <= 150)
  links.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll', highlightSection, {passive: true})
highlightSection()

document.querySelector('#year').textContent = new Date().getFullYear()
const status = document.querySelector('.email [role=status]')
let clearStatus
document.querySelector('.copy').addEventListener('click', async () => {
  const email = document.querySelector('.email a')
  try {
    await navigator.clipboard.writeText(email.textContent.trim())
    status.textContent = 'Email copied'
  } catch {
    const range = document.createRange()
    range.selectNodeContents(email)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    status.textContent = 'Email selected. Copy it from your browser.'
  }
  clearTimeout(clearStatus)
  clearStatus = setTimeout(() => { status.textContent = '' }, 3000)
})
