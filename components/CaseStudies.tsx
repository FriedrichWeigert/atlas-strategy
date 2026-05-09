'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const CASES = [
  {
    title: 'A North Sea operator decides not to sell.',
    body: 'An eighteen-month engagement on a $2.4B mature-field divestment.',
    accent: 'rgba(43,111,235,0.12)',
  },
  {
    title: 'A sovereign fund rewrites its mandate.',
    body: 'Twelve weeks. One letter. A reallocation delivered a generation.',
    accent: 'rgba(139,58,15,0.14)',
  },
  {
    title: 'A hospital network steps back from a merger.',
    body: 'We helped the chair separate the question of cost from the question of mission.',
    accent: 'rgba(43,111,235,0.08)',
  },
]

export default function CaseStudies() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      const base = { trigger: sectionRef.current, start: 'top 80%' }

      gsap.from('.cs-label',   { ...base, y: 18, opacity: 0, duration: 0.6, ease: 'power3.out' })
      gsap.from('.cs-heading', { ...base, y: 32, opacity: 0, duration: 0.85, ease: 'power3.out', delay: 0.1 })
      gsap.from('.cs-sub',     { ...base, y: 20, opacity: 0, duration: 0.65, ease: 'power3.out', delay: 0.2 })
      gsap.from('.cs-cta-btn', { ...base, y: 18, opacity: 0, duration: 0.55, ease: 'power3.out', delay: 0.25 })

      gsap.from('.case-card', {
        scrollTrigger: { trigger: '.cases-grid', start: 'top 82%' },
        y: 48, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.14,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-28 border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <div className="cs-label text-[10px] font-semibold tracking-[0.22em] text-[#2B6FEB] uppercase mb-5">
              Selected Work
            </div>
            <h2 className="cs-heading text-4xl md:text-5xl font-extrabold text-white tracking-[-0.025em] leading-[1.08] max-w-md mb-4">
              Most of our work is not public.
            </h2>
            <p className="cs-sub text-sm text-[#8b8b9a] max-w-sm leading-[1.75]">
              A representative selection — anonymised where required, attributed where the client chose to be named.
            </p>
          </div>
          <a
            href="#"
            className="cs-cta-btn btn-magnetic flex-shrink-0 text-xs border border-white/20 text-white px-4 py-2 rounded-md hover:border-white/40 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b] transition-all duration-200 self-start md:self-end"
          >
            All case studies
          </a>
        </div>

        {/* Cards */}
        <div className="cases-grid grid md:grid-cols-3 gap-4">
          {CASES.map((c) => (
            <div
              key={c.title}
              className="case-card group rounded-xl border border-white/[0.06] hover:border-white/[0.12] transition-all duration-400 overflow-hidden cursor-pointer"
              style={{
                background: '#111116',
                boxShadow: '0 4px 30px rgba(0,0,0,0.35)',
              }}
            >
              {/* Image placeholder */}
              <div className="relative h-44 overflow-hidden" style={{ background: '#0e0e12' }}>
                <div
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                  style={{ background: `radial-gradient(ellipse at 30% 40%, ${c.accent} 0%, transparent 60%)` }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to bottom, transparent 40%, #111116 100%)' }}
                />
              </div>
              <div className="p-5">
                <h3 className="text-sm font-semibold text-white mb-2 leading-snug group-hover:text-white/90 transition-colors duration-200">
                  {c.title}
                </h3>
                <p className="text-xs text-[#5a5a6b] leading-[1.7]">{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
