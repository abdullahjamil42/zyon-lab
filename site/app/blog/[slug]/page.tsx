import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHero, Section, PageEnd, Sample } from '../../ui'
import { postList } from '../../data'

export function generateStaticParams() {
  return postList.map((s) => ({ slug: s.slug }))
}
export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = postList.find((x) => x.slug === slug)
  return p ? { title: `${p.title} | Zyon Lab`, description: p.summary } : {}
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const idx = postList.findIndex((x) => x.slug === slug)
  if (idx < 0) notFound()
  const p = postList[idx]
  const more = postList.filter((x) => x.slug !== p.slug).slice(0, 2)
  return (
    <main className="page">
      <PageHero
        eyebrow={p.tag}
        title={p.title}
        lead={p.summary}
        crumbs={[{ href: '/blog', label: 'Blog' }, { label: p.title }]}
      >
        <p className="post-meta">
          {p.date} · {p.read} <Sample />
        </p>
      </PageHero>
      <Section>
        <article className="article">
          {p.body.map((b, i) => (
            <div key={i}>
              {b.h && <h2>{b.h}</h2>}
              {b.p.map((t) => (
                <p key={t}>{t}</p>
              ))}
              {b.list && (
                <ul>
                  {b.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </article>
      </Section>
      <Section title="More to read">
        <ul className="posts">
          {more.map((m) => (
            <li key={m.slug}>
              <Link href={`/blog/${m.slug}`} className="post-row">
                <span className="post-meta">
                  {m.date} · {m.read}
                </span>
                <h3>{m.title}</h3>
                <p>{m.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <PageEnd />
    </main>
  )
}
