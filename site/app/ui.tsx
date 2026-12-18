import Link from 'next/link'
import type { ReactNode } from 'react'
import SiteFooter from './SiteFooter'
import BackButton from './BackButton'
import type { Faq } from './data'

export function Sample() {
  return <span className="tag-sample">Sample</span>
}

const homeHash: Record<string, string> = {
  'Our work': '/#more',
  Blog: '/#blog',
}

// Catalogue pages get one way out: back to the list, or to the section on the home page.
// A case study opened with "View details" on the home page goes back there instead.
export function Crumbs({ items }: { items: { href?: string; label: string }[] }) {
  const parent = [...items].reverse().find((i) => i.href)
  const href = parent?.href || homeHash[items[0]?.label] || '/'
  return <BackButton href={href} />
}

export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
}: {
  eyebrow?: string
  title: string
  lead?: string
  crumbs?: { href?: string; label: string }[]
  children?: ReactNode
}) {
  return (
    <header className="phero">
      <div className="wrap">
        {crumbs && <Crumbs items={crumbs} />}
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {lead && <p className="plead">{lead}</p>}
        {children}
      </div>
    </header>
  )
}

export function Section({
  title,
  lead,
  children,
  id,
}: {
  title?: string
  lead?: string
  children: ReactNode
  id?: string
}) {
  return (
    <section className="psec" id={id}>
      <div className="wrap">
        {title && (
          <div className="psec-head">
            <h2>{title}</h2>
            {lead && <p>{lead}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}

export function Checks({ items }: { items: string[] }) {
  return (
    <ul className="checks">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  )
}

export function Steps({ items }: { items: { t: string; b: string }[] }) {
  return (
    <ol className="steps4">
      {items.map((s, i) => (
        <li key={s.t}>
          <span className="steps4-n">{String(i + 1).padStart(2, '0')}</span>
          <h3>{s.t}</h3>
          <p>{s.b}</p>
        </li>
      ))}
    </ol>
  )
}

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  )
}

// Closing band and footer shared by every inner page
export function PageEnd({
  title = 'Tell us what slows your team down',
  lead = 'Write a few lines about the problem. We reply with questions or a rough plan.',
}: {
  title?: string
  lead?: string
}) {
  return (
    <div className="sfoot-band">
      <div className="wrap cta">
        <h2>{title}</h2>
        <p>{lead}</p>
        <div className="actions">
          <Link className="btn btn-light" href="/#contact">
            Start a project
          </Link>
          <Link className="btn-text btn-text-light" href="/#process">
            See how a project runs
          </Link>
        </div>
      </div>
      <SiteFooter />
    </div>
  )
}

// Footer band without the call to action, for the contact page
