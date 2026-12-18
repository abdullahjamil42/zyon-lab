'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'

export default function BackButton({ href }: { href: string }) {
  const router = useRouter()
  const pathname = usePathname()
  const onClick = (e: React.MouseEvent) => {
    // Opened from the laptop on the home page: go back to it, not to the catalogue
    const saved = sessionStorage.getItem('zyon-back')
    if (!saved) return
    const [slug, back] = saved.split('|')
    if (pathname.replace(/\/$/, '').endsWith('/' + slug)) {
      e.preventDefault()
      sessionStorage.removeItem('zyon-back')
      router.push(back)
    }
  }
  return (
    <Link href={href} className="back-btn" onClick={onClick}>
      <span aria-hidden="true">←</span> Back
    </Link>
  )
}
