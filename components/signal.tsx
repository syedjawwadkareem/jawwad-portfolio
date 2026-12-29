'use client'

import { useEffect, useRef } from 'react'

// A travelling wave made of phase-shifted lines. Use local coordinates so the
// same drawing follows the light behind both portrait crops.
export function Signal() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const context = ctx
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0, height = 0, frame = 0, last = 0, elapsed = 0
    let visible = false
    let gradient:CanvasGradient
    const {sin,cos,PI} = Math
    function wave(u:number, strand:number) {
      const phase = 10*u - elapsed
      const envelope = .068 + .046*cos(7*u + elapsed*.7)
      const spread = strand * (.052 + .048*cos(9*u - elapsed*.6))
      return height * (.73 - .46*u + spread + envelope * sin(phase + strand*1.6)
        + .028*cos(18*u + elapsed*.65 + strand))
    }
    function draw() {
      context.clearRect(0,0,width,height)
      context.strokeStyle = gradient
      const steps = Math.ceil(width / 6)
      for (let row = -12; row <= 12; row++) {
        const strand = row/12
        context.lineWidth = row === 0 ? 1.6 : .8
        context.globalAlpha = row === 0 ? .84 : .34 - Math.abs(strand)*.19
        context.beginPath()
        for (let k=0;k<=steps;k++) {
          context.lineTo(width*k/steps,wave(k/steps,strand))
        }
        context.stroke()
      }
      // Tiny travelling glints on the strands.
      for (let i=0;i<32;i++) {
        const u = (i*.618 + elapsed*(.055 + (i%5)*.015)) % 1
        const x = width*u, y = wave(u,((i*7)%25-12)/12)
        const radius = i%4===0 ? 2.1 : 1
        context.globalAlpha = Math.min(1,u*6,(1-u)*6)*.85
        context.fillStyle = '#fff3cc'
        context.beginPath()
        context.arc(x,y,radius,0,2*PI)
        context.fill()
        if (radius>1) {
          context.globalAlpha *= .23
          context.beginPath()
          context.arc(x,y,6,0,2*PI)
          context.fill()
        }
      }
    }
    function tick(now:number) {
      frame = requestAnimationFrame(tick)
      if (now-last < 1000/30-1) return
      elapsed += Math.min(65,now-last)*.0012
      last = now
      draw()
    }
    function sync() {
      cancelAnimationFrame(frame)
      if (!reducedMotion.matches && visible && !document.hidden && !document.querySelector('dialog[open]')) {
        frame = requestAnimationFrame(tick)
      }
    }
    const size = new ResizeObserver(([entry])=>{
      width = entry.contentRect.width
      height = entry.contentRect.height
      const ratio = Math.min(devicePixelRatio,1.5,1600/width)
      canvas.width = Math.round(width*ratio)
      canvas.height = Math.round(height*ratio)
      context.setTransform(ratio,0,0,ratio,0,0)
      gradient = context.createLinearGradient(0,0,width,0)
      gradient.addColorStop(0,'#ff5b1500')
      gradient.addColorStop(.18,'#ff8b43')
      gradient.addColorStop(.45,'#ffe8bb')
      gradient.addColorStop(.8,'#ffbe73')
      gradient.addColorStop(1,'#fff7d5')
      draw()
    })
    const viewport = new IntersectionObserver(([entry])=>{
      visible = entry.isIntersecting
      sync()
    },{rootMargin:'-84px 0px 0px'})
    const dialogs = new MutationObserver(sync)
    dialogs.observe(document.body,{childList:true})
    size.observe(canvas)
    viewport.observe(canvas.closest('.scene')!)
    reducedMotion.addEventListener('change',sync)
    document.addEventListener('visibilitychange',sync)
    return () => {
      reducedMotion.removeEventListener('change',sync)
      document.removeEventListener('visibilitychange',sync)
      cancelAnimationFrame(frame)
      size.disconnect()
      viewport.disconnect()
      dialogs.disconnect()
    }
  },[])
  return <canvas ref={ref} className="signal" aria-hidden />
}
