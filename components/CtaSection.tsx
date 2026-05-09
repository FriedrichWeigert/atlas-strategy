'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      const base = { trigger: sectionRef.current, start: 'top 78%' }

      gsap.from('.cta-heading', { ...base, y: 32, opacity: 0, duration: 0.85, ease: 'power3.out' })
      gsap.from('.cta-sub',     { ...base, y: 20, opacity: 0, duration: 0.65, ease: 'power3.out', delay: 0.15 })
      gsap.from('.cta-buttons', { ...base, y: 18, opacity: 0, duration: 0.55, ease: 'power3.out', delay: 0.28 })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-32 text-center border-t border-white/[0.05] overflow-hidden"
    >
      {/* Soft bg glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 60%, rgba(43,111,235,0.05) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-2xl mx-auto px-6">
        <h2 className="cta-heading text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-[-0.03em] leading-[1.06] mb-5">
          The question, then the work.
        </h2>
        <p className="cta-sub text-sm text-[#8b8b9a] leading-[1.75] mb-9 max-w-md mx-auto">
          Most engagements begin with a thirty minute call. We respond to every note within two business days.
        </p>

        <div className="cta-buttons flex items-center justify-center gap-3 flex-wrap">
          <a
            href="#"
            className="btn-magnetic text-sm bg-[#2B6FEB] text-white px-5 py-2.5 rounded-md font-semibold hover:bg-[#3a7fff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B6FEB]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b] transition-colors duration-200"
            style={{ boxShadow: '0 0 24px rgba(43,111,235,0.3)' }}
          >
            Schedule a conversation
          </a>
          <a
            href="#"
            className="btn-magnetic text-sm border border-white/20 text-white px-5 py-2.5 rounded-md font-medium hover:border-white/40 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b] transition-colors duration-200"
          >
            About Atlas
          </a>
        </div>
      </div>
    </section>
  )
}
