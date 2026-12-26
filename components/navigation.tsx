'use client'

import Image from 'next/image'
import { ArrowUpRight, Command, Moon, Sun } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { pages } from '@/lib/profile'
import { useControls } from './controls'

export function Navigation() {
  const {open, toggleTheme, theme} = useControls()
  const [menu,setMenu] = useState(false)
  const [selected, select] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const progress = useRef<HTMLDivElement>(null)
  const nav = useRef<HTMLElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const sections = pages.map(([,id]) => document.getElementById(id))
    let frame = 0
    function update() {
      frame = 0
      // Route changes can detach the header before a queued frame runs.
      const bar = progress.current
      if (!bar) return
      const range = document.documentElement.scrollHeight - innerHeight
      const current = sections.findLastIndex(section => section && section.getBoundingClientRect().top <= 150)
      bar.style.transform = 'scaleX(' + Math.min(1,Math.max(0, scrollY / (range || 1))) + ')'
      setScrolled(scrollY > 36)
      select(current)
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update) }
    const observer = new ResizeObserver(schedule)
    observer.observe(document.body)
    window.addEventListener('scroll', schedule, {passive:true})
    update()
    return () => { observer.disconnect(); window.removeEventListener('scroll', schedule); cancelAnimationFrame(frame) }
  }, [])
  useEffect(() => {
    if (!menu) return
    nav.current?.querySelector('a')?.focus()
    const close = (e: MouseEvent) => {if (!button.current?.contains(e.target as Node)) setMenu(false)}
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [menu])
  useLayoutEffect(() => {
    const links = nav.current!
    const desktop = matchMedia('(min-width:701px)')
    function position() {
      const target = links.querySelector<HTMLElement>('a:focus-visible, a:hover')
        ?? links.querySelector<HTMLElement>('[aria-current]')
      if (!desktop.matches || !target) return
      links.dataset.tracking = ''
      links.style.setProperty('--left',target.offsetLeft+'px')
      links.style.setProperty('--width',target.offsetWidth+'px')
    }
    const observer = new ResizeObserver(position)
    links.querySelectorAll('a').forEach(a => observer.observe(a))
    const events = ['pointerover','pointerleave','focusin','focusout']
    events.forEach(name => links.addEventListener(name,position))
    position()
    return () => {
      observer.disconnect()
      events.forEach(name => links.removeEventListener(name,position))
    }
  }, [selected])
  const themeLabel = 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode'
  return <header className={scrolled ? 'scrolled' : ''} onKeyDown={e=>{
    if (e.key === 'Escape' && menu) {setMenu(false); button.current?.focus()}
  }} onBlur={e=>{if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false)}}>
    <div className="progress" ref={progress} aria-hidden />
    <div className="wrap masthead">
      <a className="logo" href="#home" aria-label="Jawwad Kareem home">
        <Image src="/mark.svg" width={58} height={38} alt="" unoptimized />
      </a>
      <nav ref={nav} id="navigation" aria-label="Main navigation" className={menu?'visible':''}>
        {pages.map(([name,id],i)=><a href={'#'+id} key={id} aria-current={selected===i?'location':undefined}>{name}</a>)}
      </nav>
      <div className="tools">
        <button id="commands" aria-label="Open command palette" title="Quick actions (Ctrl or ⌘ K)" aria-haspopup="dialog" aria-keyshortcuts="Control+k Meta+k" onClick={()=>open('palette')}><Command aria-hidden /></button>
        <button id="theme" aria-label={themeLabel} title={themeLabel} onClick={toggleTheme}>
          <Sun className="sun" aria-hidden /><Moon className="moon" aria-hidden />
        </button>
      </div>
      <a className="pill talk" href="#contact"><span className="roll">Contact</span> <ArrowUpRight aria-hidden /></a>
      <button id="menu" ref={button} aria-label="Toggle navigation" aria-controls="navigation" aria-expanded={menu} onClick={()=>setMenu(!menu)}>
        <span/><span/>
      </button>
    </div>
  </header>
}
