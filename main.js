import { renderStudy, stopDemo } from './studies.js'
import { setupCommands } from './controls.js'
import './refinements.css'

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
const dialog = document.querySelector('#study')

const preview = gallery.querySelector('.preview')
const list = gallery.querySelector('.project-list')
let current = 0

function cover(index) {
  return `<span class="cover" data-art="${index}"><img alt="" decoding="async" width="1536" height="1024"></span>`
}

function showPreview(index) {
  preview.setAttribute('aria-label', 'Open ' + projects[index].title)
  for (const group of [list, preview]) {
    group.querySelector('.selected')?.classList.remove('selected')
    group.children[index].classList.add('selected')
  }
}

function openProject(index) {
  const project = projects[index]
  current = index
  dialog.querySelector('.cover').innerHTML = '<img src="/projects.webp" alt="" width="1536" height="1024">'
  dialog.querySelector('.cover').dataset.art = index
  dialog.querySelector('.dates').textContent = project.dates
  dialog.querySelector('h2').textContent = project.title
  dialog.querySelector('.description').textContent = project.description
  dialog.querySelector('.tags').replaceChildren(...project.stack.map(tech => {
    const item = document.createElement('li')
    item.textContent = tech
    return item
  }))
  renderStudy(dialog, index)
  if (!dialog.open) dialog.showModal()
  else dialog.querySelector('h2').focus({preventScroll: true})
  dialog.scrollTop = 0
}

projects.forEach((project, index) => {
  const button = document.createElement('button')
  button.className = 'project'
  button.setAttribute('aria-haspopup', 'dialog')
  button.innerHTML = `
    ${cover(index)}
    <span class="number">0${index+1}</span>
    <span class="title">${project.title}</span>
    <span class="type">${project.type}</span>
    <span class="open"><svg aria-hidden="true"><use href="#diagonal"/></svg></span>
  `
  button.addEventListener('click', () => openProject(index))
  button.addEventListener('pointerenter', () => showPreview(index))
  button.addEventListener('focus', () => showPreview(index))
  list.append(button)
  preview.insertAdjacentHTML('beforeend', cover(index))
})
showPreview(0)
preview.addEventListener('click', () => list.querySelector('.selected').click())

// Load the shared cover sheet just before the gallery enters view.
const artwork = new IntersectionObserver(entries => {
  if (!entries.some(entry => entry.isIntersecting)) return
  gallery.querySelectorAll('.cover img').forEach(image => {
    image.src = '/projects.webp'
  })
  artwork.disconnect()
}, {rootMargin: '140px'})
artwork.observe(gallery)
dialog.querySelector('h2').tabIndex = -1
dialog.querySelector('.next').addEventListener('click', () => openProject((current + 1) % projects.length))

dialog.addEventListener('close', stopDemo)
setupCommands(projects, openProject)

const switches = document.querySelectorAll('[data-view]')
switches.forEach(button => button.addEventListener('click', () => {
  gallery.dataset.layout = button.dataset.view
  list.scrollLeft = 0
  switches.forEach(item => item.setAttribute('aria-pressed', item === button))
}))

// Phones and touch devices start with all artwork visible.
const stacked = matchMedia('(max-width: 900px), (hover: none)')
function chooseLayout() {
  switches[stacked.matches ? 0 : 1].click()
  showPreview(current)
}
chooseLayout()
stacked.addEventListener('change', chooseLayout)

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
const header = document.querySelector('header')
let lastSection
const progress = document.querySelector('.progress')
function highlightSection() {
  const range = document.documentElement.scrollHeight - innerHeight
  progress.style.transform = 'scaleX(' + (range > 0 ? Math.min(1, scrollY / range) : 0) + ')'
  header.classList.toggle('scrolled', scrollY > 36)
  const current = sections.findLastIndex(section => section.getBoundingClientRect().top <= 150)
  if (lastSection === current) return
  lastSection = current
  links.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll', highlightSection, {passive: true})
new ResizeObserver(highlightSection).observe(document.body)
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

const portrait = document.querySelector('.portrait img')
function matchCutout() {
  portrait.parentElement.style.setProperty('--cutout', `url("${portrait.currentSrc}")`)
}
portrait.addEventListener('load', matchCutout)
if (portrait.complete) matchCutout()

const hero = document.querySelector('.hero')
const light = hero.querySelector('.light')
const motion = matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)')
hero.addEventListener('pointermove', event => {
  if (!motion.matches) return
  light.style.setProperty('--x', (event.clientX / innerWidth - .5) * 32 + 'px')
  light.style.setProperty('--y', (event.clientY / innerHeight - .5) * 24 + 'px')
})

hero.addEventListener('pointerleave', () => {
  light.style.removeProperty('--x')
  light.style.removeProperty('--y')
})

const clock = document.querySelector('.location time')
const karachi = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Karachi', hour: 'numeric', minute: '2-digit'
})
function updateClock() {
  clock.textContent = karachi.format(new Date())
  setTimeout(updateClock, 60000 - Date.now() % 60000)
}
updateClock()
// The phone gallery scrolls natively. Buttons also work without gestures.
const pager = document.createElement('div')
pager.className = 'pager'
const dots = projects.map(({ title }, i) => {
  const dot = document.createElement('button')
  dot.setAttribute('aria-label', 'Show ' + title)
  dot.onclick = () => {
    list.scrollTo({left: list.children[i].offsetLeft})
  }
  pager.append(dot)
  return dot
})
gallery.append(pager)
function markSlide() {
  const width = list.children[1].offsetLeft - list.children[0].offsetLeft
  const slide = width ? Math.round(list.scrollLeft / width) : 0
  dots.forEach((dot, i) => dot.setAttribute('aria-current', i === slide))
}
list.addEventListener('scroll', markSlide, {passive:true})
new ResizeObserver(markSlide).observe(list)
markSlide()

const nearby = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue
    nearby.unobserve(entry.target)
    if (entry.target.id === 'toolkit') import('./toolkit.js')
    if (entry.target.id === 'github-activity') import('./activity.js').then(module => module.activity())
  }
}, {rootMargin:'450px'})
nearby.observe(document.querySelector('#toolkit'))
nearby.observe(document.querySelector('#github-activity'))

const reveal = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue
    entry.target.classList.add('arrived')
    reveal.unobserve(entry.target)
  }
})
document.querySelectorAll('.section h2, .jobs article, footer h2').forEach(el => reveal.observe(el))

for (const button of document.querySelectorAll('.pill')) {
  button.addEventListener('pointermove', event => {
    if (!motion.matches) return
    const rect = button.getBoundingClientRect()
    button.style.translate = (event.clientX - rect.left - rect.width/2) * .075 + 'px ' +
      (event.clientY - rect.top - rect.height/2) * .14 + 'px'
  })
  button.addEventListener('pointerleave', () => button.style.removeProperty('translate'))
}
