'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { navLinks } from './data'

const root = () => document.documentElement

// Below 1040px the links live in a menu. The button sits in the nav pill, the panel outside it
// (the pill's blur would otherwise clip and re-anchor a fixed panel). They talk through a class on <html>.
export function MenuButton() {
  const toggle = () => root().classList.toggle('menu-open')
  return (
    <button type="button" className="menu-btn" aria-controls="mobile-menu" aria-label="Menu" onClick={toggle}>
      <span />
      <span />
    </button>
  )
}

export function MenuPanel() {
  const path = usePathname()
  useEffect(() => {
    root().classList.remove('menu-open')
  }, [path])
  return (
    <div id="mobile-menu" className="mobile-menu" onClick={() => root().classList.remove("menu-open")}>
      {navLinks.map((l) => (
        <Link key={l.href} href={l.href}>
          {l.label}
        </Link>
      ))}
      <Link href="/#contact" className="mobile-menu-cta">
        Start a project
      </Link>
    </div>
  )
}
