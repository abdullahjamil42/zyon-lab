'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Scroll motion for everything below the 3D stage
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      // Process: pinned, the step cards slide sideways as you scroll
      mm.add('(min-width: 900px)', () => {
        const track = document.querySelector<HTMLElement>('.process-track')
        if (!track) return
        const distance = () => track.scrollWidth - window.innerWidth
        const st = {
          trigger: '.process',
          start: 'top top',
          end: () => '+=' + distance(),
          scrub: 0.6,
          invalidateOnRefresh: true,
        }
        gsap.to(track, { x: () => -distance(), ease: 'none', scrollTrigger: { ...st, pin: true } })
        gsap.fromTo('.process-bar-fill', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: st })
        if (!reduce) {
          // Each card's big number drifts against the slide
          gsap.utils.toArray<HTMLElement>('.pstep-num').forEach((n) => {
            gsap.fromTo(n, { xPercent: 30 }, { xPercent: -10, ease: 'none', scrollTrigger: st })
          })
        }
      })

      if (!reduce) {
        // Headings: words rise out of their masks
        gsap.utils.toArray<HTMLElement>('.section [data-split], .process [data-split], .contact [data-split]').forEach((el) => {
          gsap.from(el.querySelectorAll('.word > span'), {
            yPercent: 110,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.06,
            scrollTrigger: { trigger: el, start: 'top 85%' },
          })
        })

        // Body content fades up in small groups
        gsap.set('[data-reveal]', { opacity: 0, y: 32 })
        ScrollTrigger.batch('[data-reveal]', {
          start: 'top 90%',
          onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08 }),
        })

        // Footer wordmark: letters rise from below the edge
        gsap.from('.wordmark .ch', {
          yPercent: 100,
          duration: 1.2,
          ease: 'power4.out',
          stagger: 0.05,
          scrollTrigger: { trigger: '.wordmark', start: 'top 98%' },
        })
      }

      // Banner: steady drift that speeds up, leans and reverses with the scroll
      const track = document.querySelector<HTMLElement>('.marquee-track')
      if (track && !reduce) {
        const loop = gsap.to(track, { xPercent: -50, ease: 'none', duration: 40, repeat: -1 })
        const skew = gsap.quickTo(track, 'skewX', { duration: 0.4, ease: 'power3.out' })
        let settle: gsap.core.Tween | undefined
        ScrollTrigger.create({
          onUpdate: (self) => {
            const v = self.getVelocity()
            const dir = self.direction
            settle?.kill()
            gsap.to(loop, { timeScale: dir * (1 + Math.min(Math.abs(v) / 250, 8)), duration: 0.2, overwrite: true })
            settle = gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.25, ease: 'power2.out' })
            skew(gsap.utils.clamp(-8, 8, v / -300))
            gsap.delayedCall(0.15, () => skew(0))
          },
        })
      }
    })
    return () => {
      ctx.revert()
      mm.revert()
    }
  }, [])
  return null
}
