'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, LayoutGrid, Menu } from 'lucide-react'
import { projects } from '@/lib/projects'
import { useControls } from './controls'
import { Cover } from './cover'

type Layout = 'list' | 'grid'
export function Gallery() {
  const {open} = useControls()
  const [layout,setLayout] = useState<Layout>('list')
  const [selected,select] = useState(0)
  const [slide, setSlide] = useState(0)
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
  function follow(event: React.PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = Math.max(72, Math.min(rect.width-72, event.clientX-rect.left))
    const y = Math.max(30, Math.min(rect.height-65, event.clientY-rect.top))
    cursor.current!.style.translate = `calc(${x}px - 50%) calc(${y}px - 50%)`
  }

  return <section className="wrap section" id="projects" aria-labelledby="projects-heading">
    <div className="section-bar">
      <h2 id="projects-heading">Selected work<span>.</span></h2>
      <div className="switcher" role="group" aria-label="Project view">
        {(['grid','list'] as const).map(view=><button key={view} aria-label={view==='grid'?'Grid view':'List view'}
          data-view={view} aria-pressed={layout===view} onClick={()=>{setLayout(view); list.current!.scrollLeft=0}}>
          {view==='grid'?<LayoutGrid aria-hidden/>:<Menu aria-hidden/>}
        </button>)}
      </div>
    </div>
    <div className="projects" data-layout={layout}>
      <button className="preview" onPointerMove={follow} aria-label={'Open '+projects[selected].title} aria-haspopup="dialog" tabIndex={-1} onClick={()=>open(selected)}>
        {projects.map(({index})=><Cover key={index} index={index} selected={selected===index}/>)}
        <span className="frame-count" aria-hidden>
          <span className="reel"><span style={{translate:'0 -'+selected+'em'}}>
            {projects.map(({index})=><span key={index}>0{index+1}</span>)}
          </span></span>
          / 0{projects.length}
        </span>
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
          <Cover index={index}/>
          <span className="number">0{index+1}</span>
          <span className="title">{title}</span>
          <span className="type">{type}</span>
          <span className="open"><ArrowUpRight aria-hidden/></span>
        </a>)}
      </div>
      <div className="pager">
        {projects.map(({title,index})=><button key={index} aria-label={'Show '+title} aria-current={index===slide}
          onClick={()=>list.current?.scrollTo({left:slides.current[index].offsetLeft})}/>)}
      </div>
    </div>
  </section>
}
