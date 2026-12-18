'use client'

import { useEffect } from 'react'

// Flashlight in both themes: a soft beam follows the cursor over the footer wordmark and reveals the letters.
// Touch screens and reduced motion skip it (CSS shows the letters in full).
export default function Flashlight() {
  useEffect(() => {
    const wrap = document.querySelector<HTMLElement>('.wordmark-wrap')
    if (!wrap) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    wrap.classList.add('has-light')

    let tx = 0
    let ty = 0
    let x = 0
    let y = 0
    let raf = 0
    const tick = () => {
      x += (tx - x) * 0.14
      y += (ty - y) * 0.14
      wrap.style.setProperty('--x', x.toFixed(1) + 'px')
      wrap.style.setProperty('--y', y.toFixed(1) + 'px')
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.3) raf = requestAnimationFrame(tick)
      else raf = 0
    }
    const move = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect()
      tx = e.clientX - r.left
      ty = e.clientY - r.top
      if (!wrap.classList.contains('is-lit')) {
        x = tx
        y = ty
        wrap.classList.add('is-lit')
      }
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const leave = () => wrap.classList.remove('is-lit')
    wrap.addEventListener('pointermove', move)
    wrap.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      wrap.removeEventListener('pointermove', move)
      wrap.removeEventListener('pointerleave', leave)
      wrap.classList.remove('has-light', 'is-lit')
    }
  }, [])
  return null
}
