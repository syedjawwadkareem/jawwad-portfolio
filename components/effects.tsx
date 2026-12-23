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
export function Portrait() {
  const light = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const beam = light.current!
    const hero = beam.closest('section')!
    const media = matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)')
    function move(e: PointerEvent) {
      if (!media.matches) return
      beam.style.setProperty('--x', (e.clientX / innerWidth - .5) * 42 + 'px')
      beam.style.setProperty('--y', (e.clientY / innerHeight - .5) * 30 + 'px')
    }
    function reset() {
      beam.style.removeProperty('--x')
      beam.style.removeProperty('--y')
    }
    const visibility = new IntersectionObserver(([entry]) => {
      hero.classList.toggle('offscreen', !entry.isIntersecting)
    })
    visibility.observe(hero)
    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerleave', reset)
    return () => {
      visibility.disconnect()
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', reset)
    }
  }, [])
  return <div className="scene">
    <div className="light" ref={light}>
      <svg aria-hidden className="ink trails" viewBox="0 0 1200 720" preserveAspectRatio="none">
        <path pathLength="1" d="M380 794 Q492 492 811 335 T1330 -72" />
        <path pathLength="1" d="M401 813 Q525 514 868 330 T1317 -42" />
        <path pathLength="1" d="M370 758 Q545 451 851 265 T1294 -61" />
      </svg>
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
        const children = target.querySelectorAll<HTMLElement>('.project, .dates, h3, .company, .company + p')
        children.forEach((child,i) => {
          animate(child, {opacity:[0.15,1], transform:['translateY(18px)','translateY(0)']},
            {duration:.53, delay:i*.068, ease:[.2,.72,.18,1]})
        })
      }
    }, {rootMargin: '0px 0px -4%'})
    document.querySelectorAll('.section h2, .jobs article, footer h2, .project-list').forEach(el => observer.observe(el))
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
