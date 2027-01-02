'use client'

import {useRef, useState, useEffect, type FormEvent, type RefObject} from 'react'
import { ArrowUpRight, ArrowDown, Copy, Check } from 'lucide-react'
import { email } from '@/lib/profile'
import { Social } from './social'
import { useControls } from './controls'

type Draft = {name:string, email:string, message:string}

export function Message({mailEnabled,draft}:{mailEnabled:boolean, draft:RefObject<Draft>}) {
  const [feedback,setFeedback] = useState(mailEnabled ? 'Your message goes directly to Jawwad.' : 'Review and send the draft in your email app.')
  const [busy,setBusy] = useState(false)
  const [fallback,setFallback] = useState('')
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string,string>
    for (const key of ['name','message']) {
      if (!data[key].trim()) {
        form.querySelector<HTMLInputElement>('[name='+key+']')?.focus()
        setFeedback('Please enter your ' + key + '.')
        return
      }
    }
    const subject = encodeURIComponent('Portfolio inquiry from ' + data.name.trim())
    const body = encodeURIComponent(data.message.trim() + '\n\n' + data.name + '\n' + data.email)
    const href = 'mailto:' + email + '?subject=' + subject + '&body=' + body
    if (!mailEnabled) {
      setFeedback('Send the draft in your email app, or email ' + email + ' directly.')
      location.href = href
      return
    }
    setBusy(true)
    setFallback('')
    setFeedback('Sending…')
    try {
      const response = await fetch('/api/contact', {
        method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data), signal:AbortSignal.timeout(12000)
      })
      if (!response.ok || !(await response.json()).accepted) throw Error('Not confirmed')
      draft.current = {name:'', email:'', message:''}
      form.reset()
      for (const el of form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input,textarea')) el.value = ''
      setFeedback('Thank you. Your message has been sent.')
    } catch {
      setFeedback('Delivery couldn’t be confirmed. ')
      setFallback(href)
    } finally { setBusy(false) }
  }
  return <form className="message" onSubmit={send} onChange={e=>{
    const input = e.target
    if (!(input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement)) return
    if (input.name in draft.current) draft.current[input.name as keyof Draft] = input.value
  }}>
    <h2 id="message-title">Get in touch<span>.</span></h2>
    <label>Name<input required name="name" defaultValue={draft.current.name} maxLength={80} autoComplete="name" autoFocus /></label>
    <label>Email<input required name="email" type="email" defaultValue={draft.current.email} maxLength={254} autoComplete="email" /></label>
    <label>Message<textarea name="message" defaultValue={draft.current.message} rows={4} maxLength={1500} required /></label>
    <input type="text" name="website" tabIndex={-1} autoComplete="off" hidden />
    <button disabled={busy} className="pill primary disabled:opacity-60" type="submit">{mailEnabled ? 'Send message' : 'Open email draft'}</button>
    <p role="status">{feedback}{fallback && <a href={fallback}>Email Jawwad directly.</a>}</p>
  </form>
}

export function Footer({mailEnabled}: {mailEnabled:boolean}) {
  const {open} = useControls()
  const [notice,notify] = useState('')
  const link = useRef<HTMLAnchorElement>(null)
  useEffect(()=>{
    if (!notice) return
    const id = setTimeout(()=>notify(''),3000)
    return ()=>clearTimeout(id)
  },[notice])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      notify('Email copied')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(link.current!)
      const selection = window.getSelection()
      selection?.removeAllRanges()
      selection?.addRange(range)
      notify('Email selected. Copy it from your browser.')
    }
  }
  return <footer id="contact">
    <div className="wrap">
      <h2>Get in touch<span>.</span></h2>
      <p className="contact-intro">For hiring inquiries or to discuss a project, email me with a short note about your team and what you’re working on.</p>
      <div className="email">
        <a ref={link} href={'mailto:'+email}>{email} <ArrowUpRight aria-hidden/></a>
        <button className="copy" aria-label="Copy email address" onClick={copy}>{notice==='Email copied'?<Check aria-hidden/>:<Copy aria-hidden/>}</button>
        <span role="status">{notice}</span>
      </div>
      {mailEnabled && <button className="pill secondary write" aria-haspopup="dialog" onClick={()=>open('compose')}><span className="roll">Send a message</span> <ArrowUpRight aria-hidden/></button>}
      <div className="credits">
        <span>© {new Date().getFullYear()} Jawwad Kareem</span>
        <Social labels />
        <a href="#home">Back to top <ArrowDown aria-hidden/></a>
      </div>
    </div>
  </footer>
}
