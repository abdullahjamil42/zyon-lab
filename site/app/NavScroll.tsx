'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { navLinks } from './data'

// Nav behaviour: shrinks to a logo-only pill when scrolling down past the top; scrolling up, hover or focus opens it again.
// A dot slides under the current link: on the home page it follows the section in view, elsewhere the current page.
const MORE_AT = 0.85 // matches the hold between MORE_IN and CLOSE_START in Stage
let popped = false
if (typeof window !== 'undefined') window.addEventListener('popstate', () => (popped = true))

export default function NavScroll() {
  const pathname = usePathname()

  useEffect(() => {
    const root = document.documentElement
    const home = pathname === '/'
    if (!home) {
      root.classList.add('nav-snap')
      root.classList.remove('nav-dark', 'nav-contact', 'detail-open', 'nav-bye')
      requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('nav-snap')))
      root.style.overflow = ''
      // A new page always starts at its top (the laptop zoom hands over from deep in the home page)
      if (!window.location.hash) window.scrollTo({ top: 0, behavior: 'instant' })
    }
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav-links a'))
    const holder = document.querySelector<HTMLElement>('.nav-links')
    const ind = document.createElement('span')
    ind.className = 'nav-ind'
    ind.setAttribute('aria-hidden', 'true')
    holder?.appendChild(ind)
    const targets = links.map((a) => {
      const anchor = a.dataset.anchor
      return home && anchor ? document.querySelector<HTMLElement>(anchor) : null
    })
    const contact = home ? document.getElementById('contact') : null
    const byPath = links.findIndex((a) => {
      const h = navLinks.find((l) => l.label === a.textContent)?.path || ''
      return !home && h !== '' && h !== '/' && (pathname === h || pathname.startsWith(h + '/'))
    })

    let last = window.scrollY
    let acc = 0
    let active = -2

    const setActive = (i: number) => {
      if (i === active) return
      active = i
      links.forEach((a, k) => a.classList.toggle('is-active', k === i))
      if (i < 0 || !holder) {
        ind.style.opacity = '0'
        return
      }
      const a = links[i]
      ind.style.opacity = '1'
      ind.style.transform = `translateX(${a.offsetLeft + a.offsetWidth / 2 - 2}px)`
    }

    const onScroll = () => {
      const y = window.scrollY
      const dy = y - last
      last = y
      if (y <= 120) {
        acc = 0
        root.classList.remove('nav-mini')
      } else {
        acc = Math.sign(dy) === Math.sign(acc) ? acc + dy : dy
        if (acc > 24) root.classList.add('nav-mini')
        else if (acc < -12) root.classList.remove('nav-mini')
      }
      if (!home) {
        setActive(byPath)
        return
      }
      const line = window.innerHeight * 0.4
      let cur = -1
      let best = -Infinity
      targets.forEach((t, k) => {
        const top = t ? t.getBoundingClientRect().top : NaN
        if (top <= line && top > best) {
          best = top
          cur = k
        }
      })
      // Past the end of a tracked section (Industries, Blog and so on) no link is current
      if (cur >= 0) {
        const r = targets[cur]?.getBoundingClientRect()
        if (r && r.height > 50 && r.bottom < line) cur = -1
      }
      if (contact && contact.getBoundingClientRect().top <= line) cur = -1
      setActive(cur)
    }
    root.classList.remove('nav-mini')
    onScroll()
    const onResize = () => {
      const i = active
      active = -2
      setActive(i)
    }
    // Section links scroll inside the home page and never leave a #hash in the address bar
    const goTo = (hash: string, instant = false) => {
      let y = 0
      const stage = document.querySelector<HTMLElement>('.stage')
      if (/^#y\d+$/.test(hash)) {
        y = Number(hash.slice(2)) // an exact spot, saved before leaving (the project the visitor opened)
      } else if (hash === '#more' && stage) {
        // The "want to see more" screen: a fixed point in the laptop's scroll timeline
        const r = stage.getBoundingClientRect()
        y = r.top + window.scrollY + MORE_AT * (r.height - window.innerHeight)
      } else {
        const el = hash && hash !== '#top' ? document.getElementById(hash.slice(1)) : null
        const small = !el || hash === '#work'
        y = el ? el.getBoundingClientRect().top + window.scrollY - (small ? 0 : 84) : 0
      }
      window.scrollTo({ top: Math.max(0, y), behavior: instant ? 'instant' : 'smooth' })
    }
    const onClick = (e: MouseEvent) => {
      if (!home || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
      const a = (e.target as HTMLElement).closest?.('a')
      const href = a?.getAttribute('href') || ''
      if (href !== '/' && !href.startsWith('/#')) return
      e.preventDefault()
      e.stopPropagation()
      document.documentElement.classList.remove('menu-open')
      goTo(href === '/' ? '#top' : href.slice(1))
      if (window.location.hash) history.replaceState(null, '', '/')
    }
    document.addEventListener('click', onClick, true)
    const onHash = () => {
      if (!home || !window.location.hash) return
      goTo(window.location.hash)
      history.replaceState(null, '', '/')
    }
    window.addEventListener('hashchange', onHash)
    // Arriving from another page with a #hash: scroll there once the stage has laid out, then drop the hash
    // Coming back with the browser's back button after "View more" also returns to that screen
    let arrive: ReturnType<typeof setTimeout> | undefined
    const back = home && popped && sessionStorage.getItem('zyon-more') === '1'
    popped = false
    if (home) sessionStorage.removeItem('zyon-more')
    if (home && (window.location.hash || back)) {
      const h = window.location.hash || '#more'
      root.classList.add('arriving')
      arrive = setTimeout(() => {
        goTo(h, true)
        history.replaceState(null, '', '/')
        requestAnimationFrame(() => root.classList.remove('arriving'))
      }, 500)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('click', onClick, true)
      window.removeEventListener('hashchange', onHash)
      clearTimeout(arrive)
      root.classList.remove('arriving')
      window.removeEventListener('resize', onResize)
      root.classList.remove('nav-mini')
      ind.remove()
    }
  }, [pathname])
  return null
}
