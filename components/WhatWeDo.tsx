'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const PRACTICES = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
    title: 'Strategy',
    body: 'We help boards and CEOs ask the right question, then answer it with conviction. Twelve to fifteen engagements a year. No more.',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Policy',
    body: 'A practice for principals navigating regulators, sovereign capital, and the politics of the next cycle. Quiet by design.',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
      </svg>
    ),
    title: 'Capital',
    body: 'Independent counsel on allocation, separation, and succession. We do not run processes; we read them.',
  },
]

export default function WhatWeDo() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      const base = { trigger: sectionRef.current, start: 'top 78%' }

      gsap.from('.wwd-label', { ...base, y: 18, opacity: 0, duration: 0.6, ease: 'power3.out' })
      gsap.from('.wwd-heading', { ...base, y: 32, opacity: 0, duration: 0.85, ease: 'power3.out', delay: 0.1 })
      gsap.from('.wwd-sub',    { ...base, y: 20, opacity: 0, duration: 0.65, ease: 'power3.out', delay: 0.2 })

      gsap.from('.practice-card', {
        scrollTrigger: { trigger: '.practice-grid', start: 'top 82%' },
        y: 45, opacity: 0, duration: 0.75, ease: 'power3.out', stagger: 0.13,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-28 max-w-6xl mx-auto px-6">
      <div className="mb-14">
        <div className="wwd-label text-[10px] font-semibold tracking-[0.22em] text-[#2B6FEB] uppercase mb-5">
          What We Do
        </div>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <h2 className="wwd-heading text-4xl md:text-5xl font-extrabold text-white tracking-[-0.025em] leading-[1.08] max-w-[280px]">
            Three practices, one conversation.
          </h2>
          <p className="wwd-sub text-sm text-[#8b8b9a] leading-[1.75] max-w-sm">
            Strategy, policy, and capital are not separate disciplines for the leaders we serve.
            We staff each engagement with partners across all three.
          </p>
        </div>
      </div>

      <div className="practice-grid grid md:grid-cols-3 gap-4">
        {PRACTICES.map((p) => (
          <div
            key={p.title}
            className="practice-card group relative rounded-xl p-6 border border-white/[0.06] hover:border-white/[0.12] transition-all duration-400 cursor-pointer overflow-hidden"
            style={{
              background: '#111116',
              boxShadow: '0 4px 30px rgba(0,0,0,0.35)',
            }}
          >
            {/* Hover glow */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at 20% 20%, rgba(43,111,235,0.06) 0%, transparent 60%)' }}
            />

            <div
              className="relative w-9 h-9 rounded-lg flex items-center justify-center text-[#2B6FEB] mb-5"
              style={{
                background: 'rgba(43,111,235,0.1)',
                border: '1px solid rgba(43,111,235,0.2)',
                boxShadow: '0 0 12px rgba(43,111,235,0.1)',
              }}
            >
              {p.icon}
            </div>

            <h3 className="relative text-sm font-semibold text-white mb-2.5">{p.title}</h3>
            <p className="relative text-sm text-[#8b8b9a] leading-[1.75] mb-5">{p.body}</p>
            <a
              href="#"
              className="relative inline-flex items-center gap-1.5 text-xs text-[#2B6FEB] hover:text-white transition-colors duration-200 group/link"
            >
              Read more
              <span className="group-hover/link:translate-x-0.5 transition-transform duration-200">→</span>
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
