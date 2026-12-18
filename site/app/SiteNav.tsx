import Link from 'next/link'
import ThemeToggle from './ThemeToggle'
import { MenuButton, MenuPanel } from './MobileMenu'
import { navLinks } from './data'

// One nav for every page. On the home page the links follow the scroll (see NavScroll), elsewhere the current page.
export default function SiteNav() {
  return (
    <>
    <header className="nav">
      <Link href="/" className="logo" aria-label="Zyon Lab home">
        <span className="logo-img" role="img" aria-label="Zyon" />
      </Link>
      <nav className="nav-links" aria-label="Main">
        {navLinks.map((l) => (
          <Link key={l.href} href={l.href} data-anchor={l.anchor || undefined}>
            {l.label}
          </Link>
        ))}
      </nav>
      <ThemeToggle />
      <MenuButton />
      <Link className="btn btn-sm nav-cta" href="/#contact">
        Start a project
      </Link>
    </header>
    <MenuPanel />
    </>
  )
}
