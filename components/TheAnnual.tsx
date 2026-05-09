'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const STATS = [
  { value: '184',    label: 'Pages, hand-numbered' },
  { value: '2,400',  label: 'Print subscribers' },
  { value: '$0',     label: 'Spent on advertising' },
  { value: '18yr',   label: 'Continuous publication' },
]

export default function TheAnnual() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef   = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      const base = { trigger: sectionRef.current, start: 'top 78%' }

      gsap.from('.annual-label',   { ...base, y: 18, opacity: 0, duration: 0.6, ease: 'power3.out' })
      gsap.from('.annual-heading', { ...base, y: 32, opacity: 0, duration: 0.85, ease: 'power3.out', delay: 0.1 })
      gsap.from('.annual-body',    { ...base, y: 20, opacity: 0, duration: 0.65, ease: 'power3.out', delay: 0.2 })
      gsap.from('.annual-ctas',    { ...base, y: 18, opacity: 0, duration: 0.55, ease: 'power3.out', delay: 0.3 })

      gsap.from('.stat-item', {
        scrollTrigger: { trigger: '.stats-grid', start: 'top 85%' },
        y: 24, opacity: 0, duration: 0.55, ease: 'power3.out', stagger: 0.09,
      })

      // Image reveal
      gsap.from(imageRef.current, {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' },
        x: 50, opacity: 0, duration: 1.1, ease: 'power3.out', delay: 0.15,
      })

      // Subtle image float
      gsap.to(imageRef.current, {
        y: -10,
        duration: 4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 1,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-28 border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="annual-label text-[10px] font-semibold tracking-[0.22em] text-[#2B6FEB] uppercase mb-5">
              The Annual / 2026
            </div>
            <h2 className="annual-heading text-4xl md:text-5xl font-extrabold text-white tracking-[-0.025em] leading-[1.08] mb-6">
              One report a year. Sent to the people who paid for it.
            </h2>
            <p className="annual-body text-sm text-[#8b8b9a] leading-[1.75] mb-9">
              The Atlas Annual is our reading of the year ahead — the decisions that mattered,
              the ones still to be made, and the questions we don&apos;t yet have answers to.
              Available to clients in February.
            </p>

            <div className="annual-ctas flex items-center gap-3 mb-12 flex-wrap">
              <a
                href="#"
                className="btn-magnetic text-sm bg-[#2B6FEB] text-white px-5 py-2.5 rounded-md font-semibold hover:bg-[#3a7fff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B6FEB]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b] transition-colors duration-200"
                style={{ boxShadow: '0 0 20px rgba(43,111,235,0.25)' }}
              >
                Read the excerpt
              </a>
              <a
                href="#"
                className="btn-magnetic text-sm border border-white/20 text-white px-5 py-2.5 rounded-md font-medium hover:border-white/40 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b] transition-colors duration-200"
              >
                Pre-order
              </a>
            </div>

            {/* Stats */}
            <div className="stats-grid grid grid-cols-2 gap-x-6 gap-y-7">
              {STATS.map((s) => (
                <div key={s.label} className="stat-item">
                  <div className="text-2xl font-bold text-white mb-0.5 tracking-[-0.02em]">
                    {s.value}
                  </div>
                  <div className="text-xs text-[#5a5a6b]">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: book image */}
          <div className="flex justify-center md:justify-end">
            <div
              ref={imageRef}
              className="relative w-56 h-80 rounded-xl overflow-hidden border border-white/[0.07]"
              style={{
                background: 'radial-gradient(ellipse at 50% 55%, #8B3A0F 0%, #5a1f05 28%, #1a0902 65%, #09090b 100%)',
                boxShadow: '0 0 60px rgba(139,58,15,0.18), 0 40px 80px rgba(0,0,0,0.7)',
              }}
            >
              {/* Warm glow layer */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'radial-gradient(ellipse at 40% 45%, rgba(220,90,30,0.45) 0%, transparent 55%)',
                }}
              />
              {/* Caption */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="text-[9px] text-white/30 mb-1 uppercase tracking-widest">The Annual</div>
                <div className="text-[10px] font-semibold text-white/60 leading-snug">
                  2026 edition — No. 2196 / 2400
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
