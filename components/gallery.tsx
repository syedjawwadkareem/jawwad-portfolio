'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { flushSync } from 'react-dom'
import { ArrowUpRight, ArrowLeft, ArrowRight, LayoutGrid, Menu } from 'lucide-react'
import { projects } from '@/lib/projects'
import { useControls } from './controls'
import { Cover } from './cover'

type Layout = 'list' | 'grid'
export function Gallery() {
  const {open, motion} = useControls()
  const [layout,setLayout] = useState<Layout>('list')
  const [selected,select] = useState(0)
  const [slide, setSlide] = useState(0)
  const preview = useRef<HTMLButtonElement>(null)
  const cursor = useRef<HTMLSpanElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const slides = useRef<HTMLAnchorElement[]>([])

  useEffect(()=>{
    const stacked = matchMedia('(max-width: 900px), (hover: none)')
    function sync() { setLayout(stacked.matches ? 'grid' : 'list') }
    const root = list.current!
    function mark() {
      if (!root.isConnected || !slides.current[1]) return
      const width = slides.current[1].offsetLeft - slides.current[0].offsetLeft
      setSlide(width ? Math.round(root.scrollLeft / width) : 0)
    }
    sync()
    stacked.addEventListener('change',sync)
    root.addEventListener('scroll',mark,{passive:true})
    const resize = new ResizeObserver(mark)
    resize.observe(root)
    return () => {
      stacked.removeEventListener('change',sync)
      root.removeEventListener('scroll',mark)
      resize.disconnect()
    }
  },[])
  useEffect(()=>{
    if (layout !== 'list' || !motion || !preview.current?.offsetWidth) return
    const root = list.current!
    // The active artwork follows the nearest row as people scroll past it.
    const observer = new IntersectionObserver(entries=>{
      if (root.matches(':hover,:focus-within') || document.querySelector('dialog[open]')) return
      for (const entry of entries) {
        if (entry.isIntersecting) select(slides.current.indexOf(entry.target as HTMLAnchorElement))
      }
    },{rootMargin:'-42% 0px -42% 0px'})
    slides.current.forEach(row=>observer.observe(row))
    return ()=>observer.disconnect()
  },[layout,motion])
  function setView(view:Layout) {
    if (view===layout) return
    const update = () => {
      setLayout(view)
      list.current!.scrollLeft = 0
    }
    if (!motion || !document.startViewTransition) return update()
    const root = document.documentElement
    root.dataset.swap = 'gallery'
    const transition = document.startViewTransition(()=>flushSync(update))
    transition.finished.finally(()=>delete root.dataset.swap)
  }
  function moveTo(index:number) {
    const next = (index+projects.length)%projects.length
    list.current?.scrollTo({left:slides.current[next].offsetLeft})
  }
  function follow(event: React.PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== 'mouse' || !motion) return
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--tilt-x', (0.5-(event.clientY-rect.top)/rect.height)*7+'deg')
    event.currentTarget.style.setProperty('--tilt-y', ((event.clientX-rect.left)/rect.width-0.5)*8+'deg')
    const x = Math.max(72, Math.min(rect.width-72, event.clientX-rect.left))
    const y = Math.max(30, Math.min(rect.height-65, event.clientY-rect.top))
    cursor.current!.style.translate = `calc(${x}px - 50%) calc(${y}px - 50%)`
  }

  return <section className="wrap section" id="projects" aria-labelledby="projects-heading">
    <div className="section-bar">
      <h2 id="projects-heading">Selected work<span>.</span></h2>
      <div className="switcher" role="group" aria-label="Project view">
        {(['grid','list'] as const).map(view=><button key={view} aria-label={view==='grid'?'Grid view':'List view'}
          data-view={view} aria-pressed={layout===view} onClick={()=>setView(view)}>
          {view==='grid'?<LayoutGrid aria-hidden/>:<Menu aria-hidden/>}
        </button>)}
      </div>
    </div>
    <div className="projects" data-layout={layout} data-project={projects[selected].slug}>
      <button ref={preview} className="preview" onPointerMove={follow} aria-label={'Open '+projects[selected].title} aria-haspopup="dialog" tabIndex={-1} onClick={()=>open(selected)}>
        {projects.map(({slug,index})=><Cover key={slug} slug={slug} selected={selected===index}/>)}
        <span className="frame-count" aria-hidden>
          <span className="reel"><span style={{translate:'0 -'+selected+'em'}}>
            {projects.map(({index})=><span key={index}>0{index+1}</span>)}
          </span></span>
          / 0{projects.length}
        </span>
        <span className="preview-stack" key={selected} aria-hidden>{projects[selected].stack.slice(0,3).join('  /  ')}</span>
        <span ref={cursor} className="view-project" aria-hidden>View project <ArrowUpRight/></span>
      </button>
      <div ref={list} className="project-list">
        {projects.map(({title,type,index,slug})=><a
          href={'/work/'+slug} key={slug} ref={el=>{if (el) slides.current[index]=el}}
          data-current={slide===index} className={'project'+(selected===index?' selected':'')}
          aria-haspopup="dialog" onFocus={()=>select(index)} onPointerEnter={()=>select(index)}
          onClick={event=>{
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
            event.preventDefault()
            open(index)
          }}>
          <Cover slug={slug}/>
          <span className="number">0{index+1}</span>
          <span className="title" style={{'--project-name':`project-${index}`} as CSSProperties}>{title}</span>
          <span className="type">{type}</span>
          <span className="open"><ArrowUpRight aria-hidden/></span>
        </a>)}
      </div>
      <div className="pager">
        <button className="prev-slide" aria-label="Previous project" onClick={()=>moveTo(slide-1)}><ArrowLeft aria-hidden/></button>
        {projects.map(({title,index})=><button key={index} aria-label={'Show '+title} aria-current={index===slide}
          onClick={()=>moveTo(index)}/>)}
        <button className="next-slide" aria-label="Next project" onClick={()=>moveTo(slide+1)}><ArrowRight aria-hidden/></button>
      </div>
    </div>
  </section>
}
