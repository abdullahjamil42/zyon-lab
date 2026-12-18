'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

const CAP_W = 1905 // width of the catalogue capture, see Stage

// Bridges the laptop zoom and the catalogue page. Stage leaves the screen image covering the window.
// Once the real page is ready, the image settles to the page's true size (the capture is 1905 px wide and
// the page is centred, so the two then line up), and only then dissolves over the identical page.
export default function Handoff() {
  const pathname = usePathname()

  useEffect(() => {
    const cover = document.querySelector<HTMLImageElement>('body > img.handoff')
    if (!cover || pathname === '/') return
    let gone = false
    const imgs = Array.from(document.querySelectorAll<HTMLImageElement>('main img'))
    const ready = Promise.all(
      imgs.map((i) =>
        i.complete
          ? i.decode?.().catch(() => {})
          : new Promise((r) => {
              i.addEventListener('load', r, { once: true })
              i.addEventListener('error', r, { once: true })
            }),
      ),
    )
    const timeout = new Promise((r) => setTimeout(r, 1500))
    const timers: ReturnType<typeof setTimeout>[] = []
    Promise.race([ready, timeout]).then(() => {
      if (gone) return
      requestAnimationFrame(() => {
        if (cover.classList.contains('handoff-fade')) {
          // Project zoom: the page opens on the same full-window screenshot. Settle the 3% overscan, then dissolve.
          cover.classList.add('settle')
          cover.style.transform = 'scale(1)'
          timers.push(setTimeout(() => cover.classList.add('out'), 650))
          timers.push(setTimeout(() => cover.remove(), 1150))
          return
        }
        const fit = Math.min(1, window.innerWidth / CAP_W)
        cover.classList.add('settle')
        cover.style.transform = `translate(-50%, 0px) scale(${fit})`
        timers.push(setTimeout(() => cover.classList.add('out'), 700))
        timers.push(setTimeout(() => cover.remove(), 1200))
      })
    })
    return () => {
      gone = true
      timers.forEach(clearTimeout)
    }
  }, [pathname])

  return null
}
