import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero, Section, PageEnd, Sample } from '../ui'
import { postList } from '../data'

export const metadata: Metadata = {
  title: 'Blog | Zyon Lab',
  description: 'Notes on building AI agents, voice assistants and web apps.',
}

export default function Blog() {
  return (
    <main className="page">
      <PageHero
        eyebrow="Blog"
        title="Notes from the studio"
        lead="Short, practical writing on scoping, building and running AI systems."
        crumbs={[{ label: 'Blog' }]}
      />
      <Section>
        <ul className="posts">
          {postList.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="post-row">
                <span className="post-meta">
                  {p.date} · {p.read} · {p.tag} <Sample />
                </span>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <PageEnd />
    </main>
  )
}
