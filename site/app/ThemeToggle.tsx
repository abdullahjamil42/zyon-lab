'use client'

// Sun and moon switch; the choice is kept in localStorage
export default function ThemeToggle() {
  // Circular wipe that grows from the button (View Transitions API), the way vector-ai.co does it.
  // Falls back to a short colour fade when the browser has no support or motion is reduced.
  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const html = document.documentElement
    const next = html.dataset.theme === 'dark' ? 'light' : 'dark'
    const apply = () => {
      html.dataset.theme = next
      try {
        localStorage.setItem('theme', next)
      } catch {}
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduce && typeof document.startViewTransition === 'function') {
      const r = e.currentTarget.getBoundingClientRect()
      const x = r.left + r.width / 2
      const y = r.top + r.height / 2
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
      html.style.setProperty('--vt-x', x + 'px')
      html.style.setProperty('--vt-y', y + 'px')
      html.style.setProperty('--vt-r', radius + 'px')
      html.classList.add('is-theme-wiping')
      document.startViewTransition(apply).finished.finally(() => html.classList.remove('is-theme-wiping'))
      return
    }
    html.classList.add('is-theme-switching')
    apply()
    setTimeout(() => html.classList.remove('is-theme-switching'), 320)
  }
  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label="Switch light and dark mode">
      <svg className="icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
      <svg className="icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  )
}
