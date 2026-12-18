import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHero, Section, PageEnd, Checks, Sample, Crumbs } from '../../ui'
import { caseList } from '../../data'

export function generateStaticParams() {
  return caseList.map((s) => ({ slug: s.slug }))
}
export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const c = caseList.find((x) => x.slug === slug)
  return c ? { title: `${c.client === 'Client name' ? c.title : c.client} | Zyon Lab`, description: c.summary } : {}
}

export default async function Case({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const idx = caseList.findIndex((x) => x.slug === slug)
  if (idx < 0) notFound()
  const c = caseList[idx]
  const next = caseList[(idx + 1) % caseList.length]
  return (
    <main className="page">
      {c.image ? (
        // First screen: text on the left, the screenshot (the same image as on the laptop) on the right
        <header className="case-hero">
          <div className="case-hero-text">
            <Crumbs items={[{ href: '/work', label: 'Our work' }, { label: c.client }]} />
            <p className="eyebrow">{c.kind}</p>
            <h1>{c.title}</h1>
            <p className="plead">{c.summary}</p>
          </div>
          <div className="case-shot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.image} alt={`${c.client} screenshot`} />
          </div>
        </header>
      ) : (
        <PageHero
          eyebrow={c.kind}
          title={c.title}
          lead={c.summary}
          crumbs={[{ href: '/work', label: 'Our work' }, { label: 'Case study' }]}
        >
          {c.sample && (
            <p className="note">
              <Sample /> Placeholder case study. Replace it with a real project.
            </p>
          )}
        </PageHero>
      )}
      <Section>
        {!c.image && (
          <div className="case-media">
            <div className="ph ph-lg" aria-hidden="true" />
          </div>
        )}
        <dl className="meta">
          <div>
            <dt>Project</dt>
            <dd>{c.client}</dd>
          </div>
          <div>
            <dt>Type</dt>
            <dd>{c.kind}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>{c.stack}</dd>
          </div>
          {c.url && (
            <div>
              <dt>Live</dt>
              <dd>
                <a href={c.url} target="_blank" rel="noreferrer">
                  Open the live app
                </a>
              </dd>
            </div>
          )}
        </dl>
      </Section>
      <Section title="What we built">
        <Checks items={c.built} />
      </Section>
      {c.sections?.map((s) => (
        <Section key={s.h} title={s.h}>
          <p className="prose">{s.p}</p>
        </Section>
      ))}
      <Section>
        <Link href={`/work/${next.slug}`} className="next-link">
          <span>Next project</span>
          <strong>{next.client === 'Client name' ? next.title : next.client}</strong>
        </Link>
      </Section>
      <PageEnd />
    </main>
  )
}
