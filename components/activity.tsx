'use client'

import {useEffect, useRef, useState} from 'react'

type Repo = [string,string]
type Commit = {sha:string,commit:{message:string}}
const account = 'syedjawwadkareem'
const profile = 'https://github.com/' + account
const date = new Intl.DateTimeFormat('en-GB', {day:'numeric', month:'short', year:'numeric', timeZone:'UTC'})

// Public repository metadata checked on 22 December 2026.
const snapshot:Repo[] = [
  ['jawwad-portfolio', '2026-12-22'],
  ['booran-showroom', '2026-09-28'],
  ['voxa-crm-final', '2026-09-18'],
  ['voxa-crm', '2026-07-24'],
  ['voxa', '2026-07-12'],
]


async function request<T>(path:string):Promise<T> {
  const res = await fetch('https://api.github.com/'+path, {
    signal:AbortSignal.timeout(5500), referrerPolicy:'no-referrer',
  })
  if (!res.ok) throw Error('GitHub unavailable')
  return res.json()
}

function Repository({repo:[name,pushed]}:{repo:Repo}) {
  const [commits,set] = useState<Commit[] | 'error' | 'loading' | null>(null)
  const href = profile+'/'+name
  function load() {
    if (commits && commits!=='error') return
    set('loading')
    request<Commit[]>('repos/'+account+'/'+name+'/commits?per_page=3')
      .then(set).catch(()=>set('error'))
  }
  return <details name="repositories" onToggle={e=>{if (e.currentTarget.open) load()}}>
    <summary>{name}<time dateTime={pushed}>{date.format(new Date(pushed))}</time></summary>
    <div>
      {commits==='loading' && 'Loading recent commits…'}
      {commits==='error' && 'No commit history available here.'}
      {Array.isArray(commits) && (commits.length ? commits.map(({sha,commit})=>
        <a key={sha} href={href+'/commit/'+sha}><code>{sha.slice(0,7)}</code>{commit.message.split('\n')[0]}</a>) : 'No commits yet.')}
    </div>
    <a href={href}>View repository ↗</a>
  </details>
}

export function Activity() {
  const [repos,set] = useState(snapshot)
  const [status,notify] = useState('Snapshot from 22 Dec 2026')
  const root = useRef<HTMLDivElement>(null)
  useEffect(()=>{
    let active = true
    const observer = new IntersectionObserver(([entry])=>{
      if (!entry.isIntersecting) return
      observer.disconnect()
      notify('Checking GitHub…')
      request<{name:string,pushed_at:string}[]>('users/'+account+'/repos?sort=pushed&per_page=5').then(data=>{
        if (!active) return
        const rows = data.filter(repo=>/^[\w.-]+$/.test(repo.name) && repo.pushed_at)
        set(rows.map(({name,pushed_at})=>[name,pushed_at]))
        notify(rows.length ? 'From GitHub' : 'No public repositories found.')
      }).catch(()=>{if (active) notify('Snapshot from 22 Dec 2026')})
    },{rootMargin:'450px'})
    observer.observe(root.current!)
    return () => { active=false; observer.disconnect() }
  },[])
  return <div className="activity" ref={root}>
    <p className="dates">Public repositories</p>
    <div className="repos">{repos.map(repo=><Repository key={repo[0]} repo={repo}/>)}</div>
    <p className="source" role="status">Last push dates · {status}</p>
  </div>
}
