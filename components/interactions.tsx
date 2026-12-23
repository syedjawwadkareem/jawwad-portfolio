'use client'

import {useLayoutEffect, useEffect, useRef, useState, type ReactNode} from 'react'
import {animate} from 'motion/mini'
import dynamic from 'next/dynamic'
import {X} from 'lucide-react'
import {pages, resume} from '@/lib/profile'
import {projects} from '@/lib/projects'
import {Message} from './contact'

const Study = dynamic(() => import('./study'))
import { Controls, useControls, type Panel } from './controls'

function Modal({id, title, children}: {id:string, title:string, children:ReactNode}) {
  const {open, motion} = useControls()
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = ref.current!
    const origin = document.activeElement
    dialog.showModal()
    if (id === 'study' && document.documentElement.dataset.motion === 'on') {
      const box = origin?.closest('.project,.preview')?.getBoundingClientRect()
      const x = box ? box.left + box.width/2 - innerWidth/2 : 0
      const y = box ? box.top + box.height/2 - innerHeight/2 : innerHeight * .25
      animate(dialog, {
        transform:[`translate(${x*.45}px,${y*.55}px) scale(.64)`,'none'],
        opacity:[.25,1],
      }, {duration:.47,ease:[.18,.85,.18,1]})
    }
    return () => dialog.close()
  }, [])
  function dismiss() {
    const dialog = ref.current
    if (!dialog || !motion) return open(null)
    if (dialog.dataset.closing) return
    dialog.dataset.closing = 'true'
    const animation = dialog.animate([
      {opacity:1, transform:'none'},
      {opacity:0, transform:'translateY(24px) scale(.94)'},
    ], {duration:175,easing:'ease-in',fill:'forwards'})
    animation.onfinish = () => { if (dialog.isConnected) open(null) }
  }
  return <dialog ref={ref} id={id} aria-label={title} onCancel={event => {
    event.preventDefault()
    open(null)
  }} onClick={event => {
    if (event.target !== event.currentTarget) return
    const r = event.currentTarget.getBoundingClientRect()
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dismiss()
  }}>
    {id !== 'palette' && <form method="dialog" onSubmit={event => {event.preventDefault(); dismiss()}}>
      <button aria-label={'Close ' + title}><X aria-hidden /></button>
    </form>}
    {children}
  </dialog>
}

function clean(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

function Palette() {
  const {open, toggleTheme, toggleMotion, motion} = useControls()
  const [query, setQuery] = useState('')
  const list = useRef<HTMLDivElement>(null)
  const field = useRef<HTMLInputElement>(null)
  const commands = [
    ...[...pages, ['Technology stack','toolkit'], ['Contact','contact']]
      .map(([label, id]) => ({label: id === 'projects' ? 'Selected work' : label, run: () => { location.hash = id }})),
    ...projects.map(({title},i) => ({ label:title, run: () => open(i) })),
    { label:'Write a message', run: () => open('compose') },
    { label:'Download résumé', run: () => {
      const a = document.createElement('a')
      a.href = resume
      a.download = ''
      a.click()
    }},
    { label:'Toggle light / dark theme', run:toggleTheme },
    { label:motion?'Turn off animations':'Turn on animations', run:toggleMotion },
  ].filter(({label}) => clean(label).includes(clean(query.trim())))
  function execute(command: typeof commands[number]) {
    if (!command) return
    open(null)
    command.run()
  }
  return <div onKeyDown={e => {
    if (e.key === 'Enter' && e.target === field.current) execute(commands[0])
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    const buttons = Array.from(list.current!.querySelectorAll('button'))
    const index = buttons.indexOf(e.target as HTMLButtonElement)
    const next = e.key === 'ArrowDown' ? index+1 : index === -1 ? buttons.length-1 : index-1
    ;(buttons[next] || field.current)?.focus()
  }}>
    <input type="search" ref={field} autoComplete="off" aria-label="Find a page, project or action"
      placeholder="Search pages, projects, actions…" autoFocus value={query}
      onChange={e => {setQuery(e.target.value); list.current!.scrollTop = 0}} />
    <button aria-label="Close command palette" className="dismiss" onClick={() => open(null)}>Esc</button>
    <div className="results" ref={list}>
      {commands.length === 0 && 'No matches'}
      {commands.map(c => <button key={c.label} onClick={() => execute(c)}>{c.label}</button>)}
    </div>
  </div>
}

export function Interactions({children, mailEnabled}: {children:ReactNode, mailEnabled:boolean}) {
  const [panel, open] = useState<Panel>(null)
  const [theme, setTheme] = useState('dark')
  const [motion, setMotion] = useState(false)
  function applyMotion(enabled:boolean) {
    document.documentElement.dataset.motion = enabled ? 'on' : 'off'
    setMotion(enabled)
  }
  function toggleMotion() {
    applyMotion(!motion)
    try { localStorage.setItem('jk-motion', motion ? 'off' : 'on') } catch {}
  }
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      let saved
      try { saved = localStorage.getItem('jk-motion') } catch {}
      applyMotion(saved ? saved === 'on' : !preference.matches)
    }
    sync()
    preference.addEventListener('change',sync)
    return () => preference.removeEventListener('change',sync)
  }, [])
  const draft = useRef({name:'',email:'',message:''})
  function toggleTheme() {
    const root = document.documentElement
    function change() {
      const next = root.dataset.theme === 'light' ? 'dark' : 'light'
      root.dataset.theme = next
      setTheme(next)
      try {localStorage.setItem('jk-theme', next)} catch {}
    }
    const button = document.getElementById('theme')
    if (!button || !document.startViewTransition || !motion) {
      change()
      return
    }
    const box = button.getBoundingClientRect()
    const x = box.left + box.width/2
    const y = box.top + box.height/2
    const radius = Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))
    root.style.setProperty('--origin',x+'px '+y+'px')
    root.style.setProperty('--radius',Math.ceil(radius)+'px')
    document.startViewTransition(change)
  }
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || 'dark')
    function keyboard(e:KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (!e.repeat) open(current => current === 'palette' ? null : current ?? 'palette')
      }
    }
    document.addEventListener('keydown', keyboard)
    return () => document.removeEventListener('keydown', keyboard)
  }, [])
  useEffect(() => {
    document.querySelector('meta[name=theme-color]')?.setAttribute('content',theme === 'light' ? '#f7f5f0' : '#090909')
  }, [theme])

  return <Controls.Provider value={{open, theme, toggleTheme, motion, toggleMotion}}>
    {children}
    {panel === 'palette' && <Modal id="palette" title="Command palette"><Palette /></Modal>}
    {panel === 'compose' && <Modal id="compose" title="contact form">
      <Message mailEnabled={mailEnabled} draft={draft}/>
    </Modal>}
    {typeof panel === 'number' && <Modal id="study" title="project">
      <Study index={panel} key={panel} onNext={() => open((panel + 1) % projects.length)}/>
    </Modal>}
  </Controls.Provider>
}
