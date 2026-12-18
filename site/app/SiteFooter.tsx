import Link from 'next/link'
import { footerCols } from './data'
import { site } from './content'

export default function SiteFooter() {
  return (
    <footer className="sfoot wrap">
      <div className="sfoot-top">
        <div className="sfoot-brand">
          <span className="logo-img" role="img" aria-label="Zyon" />
          <p>AI agents, voice assistants and web apps for businesses. We stay on after launch.</p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        {footerCols.map((c) => (
          <div key={c.title} className="sfoot-col">
            <h3>{c.title}</h3>
            <ul>
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer">
        <span>© 2026 Zyon Lab</span>
        <span>
          MacBook model by{' '}
          <a href="https://sketchfab.com/3d-models/macbook-pro-m3-16-inch-2024-8e34fc2b303144f78490007d91ff57c4">
            jackbaeten
          </a>
          , <a href="http://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
        </span>
      </div>
    </footer>
  )
}
