import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero, Section, PageEnd, Sample } from '../ui'
import { caseList } from '../data'

export const metadata: Metadata = {
  title: 'Our work | Zyon Lab',
  description: 'Projects we have built: an AI interview coach, a training coach and a voice receptionist.',
}

export default function Work() {
  return (
    <main className="page">
      <PageHero
        eyebrow="Our work"
        title="What we have built"
        lead="Three live projects, plus placeholders for the case studies still to come."
        crumbs={[{ label: 'Our work' }]}
      />
      <Section>
        <ul className="cards cards-2">
          {caseList.map((c) => (
            <li key={c.slug}>
              <Link href={`/work/${c.slug}`} className="card card-link card-case">
                {c.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.image} alt={`${c.client} screenshot`} loading="lazy" />
                ) : (
                  <div className="ph" aria-hidden="true" />
                )}
                <span className="card-kind">
                  {c.kind} {c.sample && <Sample />}
                </span>
                <h3>{c.client === 'Client name' ? c.title : c.client}</h3>
                <p>{c.summary}</p>
                <span className="card-more">Read the case study</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <PageEnd />
    </main>
  )
}
