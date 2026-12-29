'use client'

import Image from 'next/image'
import { Signal } from './signal'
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

export function Portrait() {
  const sceneRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const scene = sceneRef.current!
    const hero = scene.closest('section')!
    const media = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion: no-preference)')
    function move(e: PointerEvent) {
      if (!media.matches) return
      scene.style.setProperty('--x', (e.clientX / innerWidth - .5) * 72 + 'px')
      scene.style.setProperty('--y', (e.clientY / innerHeight - .5) * 50 + 'px')
    }
    function reset() {
      scene.style.removeProperty('--x')
      scene.style.removeProperty('--y')
    }
    media.addEventListener('change', reset)
    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerleave', reset)
    return () => {
      reset()
      media.removeEventListener('change', reset)
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', reset)
    }
  }, [])
  return <div className="scene" ref={sceneRef}>
    <div className="light">
      <Signal />
    </div>
    <div className="portrait">
      <Image loader={portraitLoader} src="/jawwad.webp" width={1254} height={1254} alt="Portrait of Jawwad Kareem in a suit"
        crossOrigin="anonymous" loading="eager" fetchPriority="high"
        sizes="(max-width: 700px) 72vw, (max-width: 900px) 66vw, 52vw"
        onLoad={({currentTarget: image}) => image.parentElement?.style.setProperty('--cutout', 'url("' + image.currentSrc + '")')} />
    </div>
  </div>
}

export function Choreography() {
  useEffect(() => {
    const pointer = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion: no-preference)')
    const controller = new AbortController()
    const {signal} = controller
    const observer = new IntersectionObserver(entries => {
      for (const {isIntersecting, target} of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        target.classList.add('arrived')
      }
    }, {rootMargin: '0px 0px -4%'})
    document.querySelectorAll('.section h2, .jobs article, footer h2, .work-card, .bio').forEach(el => observer.observe(el))
    const footer = new IntersectionObserver(([entry]) => {
      entry.target.classList.toggle('in-view',entry.isIntersecting)
    })
    footer.observe(document.querySelector('footer')!)
    document.querySelectorAll<HTMLElement>('.pill').forEach(button => {
      button.addEventListener('pointermove', event => {
        if (!pointer.matches) return
        const r = button.getBoundingClientRect()
        button.style.translate = (event.clientX - r.left - r.width/2)*.08 + 'px ' +
          (event.clientY - r.top - r.height/2)*.15 + 'px'
      }, {signal})
      button.addEventListener('pointerleave', () => button.style.removeProperty('translate'), {signal})
    })
    pointer.addEventListener('change', () => {
      document.querySelectorAll<HTMLElement>('.pill').forEach(button => button.style.removeProperty('translate'))
    }, {signal})
    return () => { controller.abort(); observer.disconnect(); footer.disconnect() }
  }, [])
  return null
}
