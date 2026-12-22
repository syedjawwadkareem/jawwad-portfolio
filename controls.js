const root = document.documentElement
const switcher = document.querySelector('#theme')
const palette = document.querySelector('#palette')
const search = palette.querySelector('input')
const results = palette.querySelector('.results')
const compose = document.querySelector('#compose')
const form = compose.querySelector('.message')
const feedback = form.querySelector('[role=status]')
const submit = form.querySelector('button')
const write = document.querySelector('.write')

function syncTheme() {
  const light = root.dataset.theme === 'light'
  switcher.title = 'Switch to ' + (light ? 'dark' : 'light') + ' mode'
  switcher.setAttribute('aria-label', switcher.title)
  document.querySelector('meta[name=theme-color]').content = light ? '#f7f5f0' : '#090909'
}
switcher.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'
  try { localStorage.setItem('jk-theme', root.dataset.theme) } catch {}
  syncTheme()
}
syncTheme()

write.onclick = () => compose.showModal()
if (__MAIL_ENABLED__) {
  submit.textContent = 'Send message'
  feedback.textContent = 'Your message goes directly to Jawwad.'
}
form.addEventListener('submit', async event => {
  event.preventDefault()
  if (submit.disabled) return
  const data = Object.fromEntries(new FormData(form))
  for (const key of ['name','message']) {
    if (!data[key].trim()) {
      form.elements[key].focus()
      feedback.textContent = 'Please enter your ' + key + '.'
      return
    }
  }
  const subject = encodeURIComponent('Portfolio inquiry from ' + data.name.trim())
  const body = encodeURIComponent(data.message.trim() + '\n\n' + data.name + '\n' + data.email)
  const draft = 'mailto:karimjawwad09@gmail.com?subject=' + subject + '&body=' + body
  if (!__MAIL_ENABLED__) {
    feedback.textContent = 'Send the draft in your email app, or email karimjawwad09@gmail.com directly.'
    location.href = draft
    return
  }
  submit.disabled = true
  feedback.textContent = 'Sending…'
  try {
    const response = await fetch('/api/contact', {
      method: 'POST', headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(data), signal: AbortSignal.timeout(12000)
    })
    if (!response.ok || !(await response.json()).accepted) throw Error('Not confirmed')
    form.reset()
    feedback.textContent = 'Thank you. Your message has been sent.'
  } catch {
    const fallback = document.createElement('a')
    fallback.href = draft
    fallback.textContent = 'Open an email draft instead.'
    feedback.replaceChildren('Delivery unconfirmed. ', fallback)
  } finally {
    submit.disabled = false
  }
})

export function setupCommands(projects, openProject) {
  const entries = [
    ...[['Home','home'],['Selected work','projects'],['Experience','experience'],['About me','about'],
      ['Technology stack','toolkit'],['GitHub activity','github-activity'],['Contact','contact']]
      .map(([label,id]) => [label, () => { location.hash = id }]),
    ...projects.map(({title},i) => [title, () => openProject(i)]),
    ['Write a message', () => write.click()],
    ['Download résumé', () => document.querySelector('a[download]').click()],
    ['Toggle light / dark theme', () => switcher.click()],
  ]
  function filter() {
    results.replaceChildren()
    const query = search.value.toLowerCase().trim()
    for (const [label, action] of entries) {
      if (!label.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(query.normalize('NFD').replace(/[\u0300-\u036f]/g, ''))) continue
      const button = document.createElement('button')
      button.textContent = label
      button.onclick = () => { palette.close(); action() }
      results.append(button)
    }
    if (!results.children.length) results.textContent = 'No matches'
    results.scrollTop = 0
  }
  function toggle() {
    if (palette.open) return palette.close()
    if (document.querySelector('dialog[open]')) return
    search.value = ''
    filter()
    palette.showModal()
  }
  document.querySelector('#commands').onclick = toggle
  document.addEventListener('keydown', event => {
    if (event.key.toLowerCase() === 'k' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault()
      if (!event.repeat) toggle()
    }
  })
  search.oninput = filter
  palette.querySelector('.dismiss').onclick = toggle
  palette.onkeydown = event => {
    const rows = [...results.children]
    if (event.key === 'Enter' && event.target === search) rows[0]?.click()
    if (!['ArrowDown','ArrowUp'].includes(event.key)) return
    event.preventDefault()
    const index = rows.indexOf(event.target)
    const next = index + (event.key === 'ArrowDown' ? 1 : -1)
    if (event.target === search && event.key === 'ArrowUp') rows.at(-1)?.focus()
    else (rows[next] || search).focus()
  }
}

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return
    const r = dialog.getBoundingClientRect()
    if (event.clientX < r.left || event.clientX > r.right ||
        event.clientY < r.top || event.clientY > r.bottom) dialog.close()
  })
})
