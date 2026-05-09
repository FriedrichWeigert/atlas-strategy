'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import DashboardMockup from './DashboardMockup'

export default function Hero() {
  const sectionRef   = useRef<HTMLElement>(null)
  const dashboardRef = useRef<HTMLDivElement>(null)
  const bgOrbRef     = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      // ── Entrance timeline ──────────────────────────────────────────
      const tl = gsap.timeline({ delay: 0.35 })

      tl.from('.hero-label', {
        y: 14, opacity: 0, duration: 0.65, ease: 'power3.out',
      })
        .from('.hero-heading', {
          y: 36, opacity: 0, duration: 0.85, ease: 'power3.out',
        }, '-=0.35')
        .from('.hero-sub', {
          y: 24, opacity: 0, duration: 0.65, ease: 'power3.out',
        }, '-=0.45')
        .from('.hero-ctas', {
          y: 20, opacity: 0, duration: 0.55, ease: 'power3.out',
        }, '-=0.35')
        .from(dashboardRef.current, {
          y: 50, opacity: 0, duration: 1.1, ease: 'power3.out',
        }, '-=0.3')

      // ── Floating dashboard loop ────────────────────────────────────
      gsap.to(dashboardRef.current, {
        y: -12,
        duration: 3.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 1.6,
      })

      // ── Background orb slow drift ──────────────────────────────────
      gsap.to(bgOrbRef.current, {
        scale: 1.15,
        duration: 6,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })

      // ── Parallax on scroll ─────────────────────────────────────────
      gsap.to(dashboardRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
        y: 80,
      })

      gsap.to('.hero-text-content', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
        y: -40,
        opacity: 0,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      {/* Background radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          ref={bgOrbRef}
          className="absolute top-0 left-1/2 -translate-x-1/2"
          style={{
            width: 900,
            height: 700,
            background: 'radial-gradient(ellipse at 50% 30%, rgba(43,111,235,0.08) 0%, transparent 65%)',
          }}
        />
        {/* Secondary smaller orb */}
        <div
          className="absolute bottom-0 left-1/3"
          style={{
            width: 600,
            height: 500,
            background: 'radial-gradient(ellipse, rgba(43,111,235,0.04) 0%, transparent 60%)',
          }}
        />
      </div>

      {/* Text content */}
      <div className="hero-text-content relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Label */}
        <div className="hero-label inline-flex items-center gap-2.5 mb-6">
          <div className="h-px w-8 bg-[#2B6FEB]/50" />
          <span className="text-[10px] font-semibold tracking-[0.22em] text-[#2B6FEB] uppercase">
            Atlas Strategy Group
          </span>
          <div className="h-px w-8 bg-[#2B6FEB]/50" />
        </div>

        {/* Heading */}
        <h1
          className="hero-heading text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.06] tracking-[-0.03em] mb-6"
        >
          The decisions that{' '}
          <span className="shimmer-text">define</span>
          <br />the next decade.
        </h1>

        {/* Sub */}
        <p className="hero-sub text-[#8b8b9a] text-base md:text-lg max-w-xl mx-auto leading-[1.75] mb-9">
          We advise a small number of leaders on strategy, policy, and capital —
          quietly, deliberately, and on the questions that don&apos;t have obvious answers.
        </p>

        {/* CTAs */}
        <div className="hero-ctas flex items-center justify-center gap-3 flex-wrap">
          <a
            href="#"
            className="btn-magnetic text-sm bg-[#2B6FEB] text-white px-5 py-2.5 rounded-md font-semibold hover:bg-[#3a7fff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B6FEB]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b]"
            style={{ boxShadow: '0 0 24px rgba(43,111,235,0.3)' }}
          >
            Schedule a conversation
          </a>
          <a
            href="#"
            className="btn-magnetic text-sm border border-white/20 text-white px-5 py-2.5 rounded-md font-medium hover:border-white/40 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b] transition-colors duration-200"
          >
            See our work
          </a>
        </div>
      </div>

      {/* Dashboard */}
      <div ref={dashboardRef} className="relative z-10 mt-14 max-w-5xl w-full mx-auto px-6">
        {/* Bottom glow under dashboard */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            width: '70%',
            height: 80,
            background: 'radial-gradient(ellipse, rgba(43,111,235,0.12) 0%, transparent 70%)',
            filter: 'blur(20px)',
          }}
        />
        <DashboardMockup />
      </div>
    </section>
  )
}
