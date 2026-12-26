'use client'

import {useState, useEffect, useRef, type CSSProperties} from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { projects, script } from '@/lib/projects'
import { Cover } from './cover'

type Playback = 'Play example' | 'Play from here' | 'Pause' | 'Resume' | 'Replay'

export default function Study({index,onNext}:{index:number,onNext?:()=>void}) {
  const project = projects[index]
  const [step,select] = useState(0)
  const [playback,setPlayback] = useState<Playback>('Play example')
  const title = useRef<HTMLHeadingElement>(null)
  const next = projects[(index+1)%projects.length]
  const playing = playback === 'Pause'
  useEffect(()=>{
    const dialog = title.current?.closest('dialog')
    if (dialog) {
      dialog.scrollTop = 0
      title.current?.focus({preventScroll:true})
    }
  },[index])
  useEffect(()=>{
    if (!playing) return
    const timer = setTimeout(()=>{
      if (step===project.steps.length-1) setPlayback('Replay')
      else select(step+1)
    },3900)
    return ()=>clearTimeout(timer)
  },[step, playing, project])
  function toggle() {
    if (playback === 'Replay') select(0)
    setPlayback(playing ? 'Resume' : 'Pause')
  }
  const Heading = onNext ? 'h2' : 'h1'
  const Subheading = onNext ? 'h3' : 'h2'
  return <>
    <Cover slug={project.slug}/>
    <div className="details">
      <p className="dates">{project.dates}</p>
      <Heading ref={title} id="project-title" tabIndex={-1}>{project.title}</Heading>
      <p className="problem">{project.problem}</p>
      <p className="description">{project.description}</p>
      {!onNext && project.audiences && <section className="project-audiences" aria-labelledby="project-audiences-heading">
        <h2 id="project-audiences-heading">Who uses it</h2>
        <dl>
          {project.audiences.map(([role, workflow]) => <div key={role}>
            <dt>{role}</dt>
            <dd>{workflow}</dd>
          </div>)}
        </dl>
      </section>}
      <div className="flow">
        <Subheading>How it works</Subheading>
        <div className="nodes" role="group" aria-label="Explore the system">
          {project.steps.map(([label,detail],i)=><button key={label} aria-pressed={step===i} onClick={()=>{
            setPlayback('Play from here')
            select(i)
          }}><small>0{i+1}</small>{label}
            {!onNext && <span className="step-detail">{detail}</span>}
          </button>)}
        </div>
        {onNext && <p aria-live="polite"><span className="step-text" key={step}>{project.steps[step][1]}</span></p>}
      </div>
      {project.slug === 'mia-tradie' && <div className={'demo'+(playing?' playing':'')}>
        <div>
          <button onClick={toggle}>{playback}</button>
          <div className="wave" aria-hidden>
            {Array.from({length:36},(_,i)=><i key={i} style={{
              '--level': Math.round(16+Math.abs(Math.sin(i*1.3)*Math.sin(i*.27))*84)+'%',
              '--delay': -i*97+'ms',
            } as CSSProperties} />)}
          </div>
        </div>
        <p aria-live="polite">{script[step]}</p><small>Simulated call · No audio</small>
      </div>}
      <ul className="tags">{project.stack.map(tag=><li key={tag}>{tag}</li>)}</ul>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 text-sm">
        {onNext ? <>
          <Link className="case-link" href={'/work/'+project.slug} prefetch={false}>Full page <ArrowUpRight aria-hidden/></Link>
          <button className="next" onClick={onNext}>Next project <ArrowDown aria-hidden/></button>
        </> : <Link className="next" href={'/work/'+next.slug}>{next.title} <ArrowDown aria-hidden/></Link>}
      </div>
    </div>
  </>
}
