'use client'

import { useEffect, useRef } from 'react'

// At the bottom of the page the nav logo travels down, grows, and lands on the identical footer logo.
export default function LogoFly() {
  const ref = useRef<HTMLSpanElement>(null)
  const refB = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    const elB = refB.current
    const contact = document.getElementById('contact')
    const startEl = document.querySelector<HTMLElement>('.nav .logo-img')
    const wm = document.querySelector<HTMLElement>('.wordmark-wrap .footer-logo')
    const wrap = document.querySelector<HTMLElement>('.wordmark-wrap')
    if (!el || !elB || !contact || !startEl || !wm || !wrap) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const root = document.documentElement
    const BASE_W = 1568
    let raf = 0
    const clamp = (v: number) => Math.min(1, Math.max(0, v))
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const update = () => {
      raf = 0
      const vh = window.innerHeight
      const left = document.documentElement.scrollHeight - vh - window.scrollY
      const p = clamp(1 - left / (vh * 0.9))
      const e = p * p * (3 - 2 * p)
      root.classList.toggle('nav-bye', p > 0.02)
      wrap.style.opacity = String(clamp((p - 0.9) / 0.08))
      if (p <= 0.001) {
        el.style.opacity = '0'
        elB.style.opacity = '0'
        return
      }
      const s = startEl.getBoundingClientRect()
      const w = wm.getBoundingClientRect()
      const endW = w.width
      const ex = w.left
      const ey = w.top
      const x = lerp(s.left, ex, e)
      const y = lerp(s.top, ey, e)
      const sc = lerp(s.width, endW, e) / BASE_W
      const tf = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`
      const op = String(p < 0.05 ? p / 0.05 : 1 - clamp((p - 0.93) / 0.07))
      // Maroon copy over the light page, beige copy only where the logo is over the maroon contact block
      const cut = (contact.getBoundingClientRect().top - y) / sc
      elB.style.clipPath = `inset(${Math.min(448, Math.max(0, cut)).toFixed(1)}px 0 0 0)`
      for (const n of [el, elB]) {
        n.style.transform = tf
        n.style.opacity = op
      }
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', kick, { passive: true })
    window.addEventListener('resize', kick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', kick)
      window.removeEventListener('resize', kick)
      root.classList.remove('nav-bye')
      wrap.style.opacity = ''
    }
  }, [])

  return (
    <>
      <span ref={ref} className="fly-logo logo-img" aria-hidden="true" />
      <span ref={refB} className="fly-logo fly-logo-b logo-img" aria-hidden="true" />
    </>
  )
}
