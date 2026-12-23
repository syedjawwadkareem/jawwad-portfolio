'use client'

import Image from 'next/image'
import { animate } from 'motion/mini'
import { useEffect, useRef, useState } from 'react'

const karachi = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Karachi', hour: 'numeric', minute: '2-digit',
})

export function Clock() {
  const [time, setTime] = useState('')
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    function tick() {
      setTime(karachi.format(new Date()))
      timer = setTimeout(tick, 60000 - Date.now() % 60000)
    }
    tick()
    return () => clearTimeout(timer)
  }, [])
  return <time>{time}</time>
}

// Use the existing transparent WebP exports without recompressing them.
function portraitLoader({width}: {width:number}) {
  return width <= 640 ? '/portrait-640.webp' : width <= 996 ? '/portrait-996.webp' : '/jawwad.webp'
}

// Two fans of light follow the diagonal in the portrait background.
function Signal() {
  return <svg aria-hidden className="ink signal" viewBox="0 0 1200 720" preserveAspectRatio="none">
    <defs>
      <linearGradient id="strand" gradientUnits="userSpaceOnUse" x1="400" x2="1240">
        <stop stopColor="#ff5b15" stopOpacity="0"/>
        <stop offset=".28" stopColor="#ff9f55"/>
        <stop offset=".58" stopColor="#ffcf92"/>
        <stop offset=".84" stopColor="#fff3c1"/>
        <stop offset="1" stopColor="#ff7b35" stopOpacity=".15"/>
      </linearGradient>
    </defs>
    {[false,true].map(upper=><g key={String(upper)}>
      {Array.from({length:13}, (_,i) => {
        const d = upper
          ? `M360 710 C${530+i*7} ${584-i*21} 810 ${420+i*9} 940 228 S${960+i*26} 64 1270 -110`
          : `M430 800 C600 ${460+i*18} 762 ${563-i*15} 996 357 S1170 ${116+i*23} 1350 80`
        return <path key={i} d={d} opacity={(15+i*2)/100}/>
      })}
      <path className="spark" pathLength="1" d={upper
        ? 'M360 710 C586 416 810 492 940 228 S1168 64 1270 -110'
        : 'M430 800 C600 532 762 503 996 357 S1170 208 1350 80'}/>
    </g>)}
  </svg>
}

export function Portrait() {
  const sceneRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const scene = sceneRef.current!
    const hero = scene.closest('section')!
    const media = matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)')
    function move(e: PointerEvent) {
      if (!media.matches) return
      scene.style.setProperty('--x', (e.clientX / innerWidth - .5) * 42 + 'px')
      scene.style.setProperty('--y', (e.clientY / innerHeight - .5) * 30 + 'px')
    }
    function reset() {
      scene.style.removeProperty('--x')
      scene.style.removeProperty('--y')
    }
    const visibility = new IntersectionObserver(([entry]) => {
      hero.classList.toggle('offscreen', !entry.isIntersecting)
    }, {rootMargin:'-82px 0px 0px'})
    visibility.observe(hero)
    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerleave', reset)
    return () => {
      visibility.disconnect()
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', reset)
    }
  }, [])
  return <div className="scene" ref={sceneRef}>
    <div className="light">
      <Signal />
    </div>
    <div className="portrait">
      <Image loader={portraitLoader} src="/jawwad.webp" width={1254} height={1254} alt="Jawwad Kareem"
        crossOrigin="anonymous" loading="eager" fetchPriority="high"
        sizes="(max-width: 700px) min(95vw, 460px), (max-width: 900px) 66vw, (max-width: 1100px) 62vw, min(56vw, 89svh)"
        onLoad={({currentTarget: image}) => image.parentElement?.style.setProperty('--cutout', 'url("' + image.currentSrc + '")')} />
    </div>
  </div>
}

export function Choreography() {
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const pointer = matchMedia('(hover:hover) and (pointer:fine)')
    const controller = new AbortController()
    const {signal} = controller
    const observer = new IntersectionObserver(entries => {
      for (const {isIntersecting, target} of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        if (reduced.matches) continue
        target.classList.add('arrived')
        const children = target.querySelectorAll<HTMLElement>('.project, .dates, h3, .company, .company + p, .bio > p, .toolkit')
        children.forEach((child,i) => {
          animate(child, {opacity:[0.15,1], transform:['translateY(18px)','translateY(0)']},
            {duration:.53, delay:i*.068, ease:[.2,.72,.18,1]})
        })
      }
    }, {rootMargin: '0px 0px -4%'})
    document.querySelectorAll('.section h2, .jobs article, footer h2, .project-list, .bio').forEach(el => observer.observe(el))
    document.querySelectorAll<HTMLElement>('.pill').forEach(button => {
      button.addEventListener('pointermove', event => {
        if (!pointer.matches || reduced.matches) return
        const r = button.getBoundingClientRect()
        button.style.translate = (event.clientX - r.left - r.width/2)*.08 + 'px ' +
          (event.clientY - r.top - r.height/2)*.15 + 'px'
      }, {signal})
      button.addEventListener('pointerleave', () => button.style.removeProperty('translate'), {signal})
    })
    return () => { controller.abort(); observer.disconnect() }
  }, [])
  return null
}
