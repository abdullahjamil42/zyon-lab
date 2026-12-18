import type { MetadataRoute } from 'next'
import { caseList, postList } from './data'

export const dynamic = 'force-static'
const base = 'https://zyonlab.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = ['', '/work', '/blog']
  const dyn = [
    ...caseList.map((s) => `/work/${s.slug}`),
    ...postList.map((s) => `/blog/${s.slug}`),
  ]
  return [...fixed, ...dyn].map((p) => ({ url: base + p, lastModified: new Date('2026-12-18') }))
}
