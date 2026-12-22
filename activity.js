const account = 'syedjawwadkareem'
const profile = 'https://github.com/' + account
const repos = document.querySelector('.repos')
const source = document.querySelector('.source')
const date = new Intl.DateTimeFormat('en-GB', {day:'numeric', month:'short', year:'numeric', timeZone:'UTC'})

// Public repository metadata checked on 22 December 2026.
const snapshot = [
  ['jawwad-portfolio', '2026-12-22'],
  ['booran-showroom', '2026-09-28'],
  ['voxa-crm-final', '2026-09-18'],
  ['voxa-crm', '2026-07-24'],
  ['voxa', '2026-07-12'],
]

async function request(path) {
  const response = await fetch('https://api.github.com/' + path, {
    signal: AbortSignal.timeout(5500), referrerPolicy: 'no-referrer'
  })
  if (!response.ok) throw Error('GitHub unavailable')
  return response.json()
}

function link(label, href) {
  const a = document.createElement('a')
  a.href = href
  a.textContent = label
  return a
}

function render(rows) {
  repos.replaceChildren()
  for (const [name, pushed] of rows) {
    const details = document.createElement('details')
    const summary = document.createElement('summary')
    const time = document.createElement('time')
    time.dateTime = pushed
    time.textContent = date.format(new Date(pushed))
    summary.append(name, time)
    const log = document.createElement('div')
    const repo = profile + '/' + name
    details.append(summary, log, link('View repository ↗', repo))
    repos.append(details)
    details.addEventListener('toggle', async () => {
      if (!details.open || log.childNodes.length) return
      for (const other of repos.children) if (other !== details) other.open = false
      log.textContent = 'Loading recent commits…'
      try {
        const commits = await request('repos/' + account + '/' + name + '/commits?per_page=3')
        log.replaceChildren()
        for (const {sha, commit} of commits) {
          const line = link(commit.message.split('\n')[0], repo + '/commit/' + sha)
          const code = document.createElement('code')
          code.textContent = sha.slice(0, 7)
          line.prepend(code)
          log.append(line)
        }
        if (!commits.length) log.textContent = 'No commits yet.'
      } catch {
        log.textContent = 'No commit history available here.'
      }
    })
  }
}

export async function activity() {
  render(snapshot)
  source.textContent = 'Last push dates · Checking GitHub…'
  try {
    const data = await request('users/' + account + '/repos?sort=pushed&per_page=5')
    if (repos.querySelector('[open]')) throw Error('Keep current selection')
    const rows = data.filter(repo => /^[\w.-]+$/.test(repo.name) && repo.pushed_at).map(repo => [repo.name, repo.pushed_at])
    render(rows)
    source.textContent = rows.length ? 'Last push dates · From GitHub' : 'No public repositories found.'
  } catch {
    source.textContent = 'Last push dates · Snapshot from 22 Dec 2026'
  }
}
