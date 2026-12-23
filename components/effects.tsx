'use client'

import Image from 'next/image'
import { useControls } from './controls'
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

export function MotionSwitch() {
  const {motion,toggleMotion} = useControls()
  return <button type="button" className="motion-switch" role="switch" aria-label="Animations"
    aria-checked={motion} onClick={toggleMotion} title={motion?'Turn off animations':'Turn on animations'}>
    <span aria-hidden className="meter"><i/><i/><i/><i/><i/></span>
    <span aria-hidden className="motion-label">Motion <b>{motion?'on':'off'}</b></span>
  </button>
}

export function Portrait() {
  const {motion} = useControls()
  const sceneRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const scene = sceneRef.current!
    const hero = scene.closest('section')!
    const media = matchMedia('(hover:hover) and (pointer:fine)')
    function move(e: PointerEvent) {
      if (!motion || !media.matches) return
      scene.style.setProperty('--x', (e.clientX / innerWidth - .5) * 72 + 'px')
      scene.style.setProperty('--y', (e.clientY / innerHeight - .5) * 50 + 'px')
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
      reset()
      visibility.disconnect()
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', reset)
    }
  }, [motion])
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
    const disabled = () => document.documentElement.dataset.motion === 'off'
    const pointer = matchMedia('(hover:hover) and (pointer:fine)')
    const controller = new AbortController()
    const {signal} = controller
    const observer = new IntersectionObserver(entries => {
      for (const {isIntersecting, target} of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        if (disabled()) continue
        target.classList.add('arrived')
      }
    }, {rootMargin: '0px 0px -4%'})
    document.querySelectorAll('.section h2, .jobs article, footer h2, .project-list, .bio').forEach(el => observer.observe(el))
    const footer = new IntersectionObserver(([entry]) => {
      entry.target.classList.toggle('in-view',entry.isIntersecting)
    })
    footer.observe(document.querySelector('footer')!)
    document.querySelectorAll<HTMLElement>('.pill').forEach(button => {
      button.addEventListener('pointermove', event => {
        if (!pointer.matches || disabled()) return
        const r = button.getBoundingClientRect()
        button.style.translate = (event.clientX - r.left - r.width/2)*.08 + 'px ' +
          (event.clientY - r.top - r.height/2)*.15 + 'px'
      }, {signal})
      button.addEventListener('pointerleave', () => button.style.removeProperty('translate'), {signal})
    })
    return () => { controller.abort(); observer.disconnect(); footer.disconnect() }
  }, [])
  return null
}
