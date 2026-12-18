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
          // Project: the picture lifted off the laptop screen glides into its place beside the title,
          // lands on the identical image there, then disappears; the stage colour behind it fades out
          window.scrollTo({ top: 0, behavior: 'instant' }) // measure the page from its top
          const veil = document.querySelector<HTMLElement>('body > .handoff-veil')
          if (veil) {
            veil.classList.add('out')
            timers.push(setTimeout(() => veil.remove(), 750))
          }
          const target = document.querySelector<HTMLImageElement>('.case-shot img')
          if (!target) {
            cover.classList.add('out')
            timers.push(setTimeout(() => cover.remove(), 600))
            return
          }
          const r = target.getBoundingClientRect()
          target.style.visibility = 'hidden' // one image in flight, not two
          cover.classList.add('fly')
          cover.style.top = `${r.top}px`
          cover.style.left = `${r.left}px`
          cover.style.width = `${r.width}px`
          cover.style.height = `${r.height}px`
          cover.style.borderRadius = '14px'
          timers.push(
            setTimeout(() => {
              target.style.visibility = ''
              cover.remove()
            }, 950),
          )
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
