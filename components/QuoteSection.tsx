'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function QuoteSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      gsap.from('.q-mark', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
        scale: 0.4, opacity: 0, duration: 0.75, ease: 'back.out(1.8)',
      })
      gsap.from('.q-text', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 73%' },
        y: 30, opacity: 0, duration: 0.9, ease: 'power3.out', delay: 0.18,
      })
      gsap.from('.q-attr', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 68%' },
        y: 16, opacity: 0, duration: 0.6, ease: 'power3.out', delay: 0.38,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-28 border-t border-b border-white/[0.05] overflow-hidden"
      style={{ background: '#0d0d11' }}
    >
      {/* Subtle radial bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(43,111,235,0.04) 0%, transparent 65%)',
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <div className="q-mark text-6xl font-serif text-[#2B6FEB] leading-none mb-6 select-none"
          style={{ textShadow: '0 0 24px rgba(43,111,235,0.4)' }}
        >
          &ldquo;
        </div>

        <blockquote className="q-text text-xl md:text-2xl lg:text-3xl text-white/90 font-medium leading-[1.55] tracking-[-0.01em] mb-8">
          Atlas does not pitch, does not sell, and does not exaggerate. They write one letter,
          sign it, and stand behind it. That is the entire engagement.
        </blockquote>

        <p className="q-attr text-xs text-[#5a5a6b] tracking-wide">
          — Chair, FTSE-listed energy operator
        </p>
      </div>
    </section>
  )
}
