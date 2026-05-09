'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const NAV_LINKS = ['Home', 'Services', 'Case studies', 'About', 'Contact']

export default function Navbar() {
  const navRef   = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.nav-logo', {
        y: -16, opacity: 0, duration: 0.7, ease: 'power3.out', delay: 0.1,
      })
      gsap.from('.nav-link', {
        y: -12, opacity: 0, duration: 0.5, ease: 'power3.out',
        stagger: 0.06, delay: 0.25,
      })
      gsap.from('.nav-cta', {
        y: -12, opacity: 0, duration: 0.5, ease: 'power3.out', delay: 0.55,
      })
    }, navRef)

    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      ctx.revert()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#09090b]/80 backdrop-blur-xl border-b border-white/[0.05]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="nav-logo flex items-center gap-2 group">
          <div className="w-6 h-6 rounded-full border border-[#2B6FEB]/60 flex items-center justify-center transition-all duration-300 group-hover:border-[#2B6FEB] group-hover:shadow-[0_0_12px_rgba(43,111,235,0.4)]">
            <div className="w-2.5 h-2.5 rounded-full bg-[#2B6FEB]" />
          </div>
          <span className="text-sm font-semibold text-white tracking-wide">Atlas</span>
        </a>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item}
              href="#"
              className="nav-link text-xs text-[#8b8b9a] hover:text-white transition-colors duration-200 relative after:absolute after:bottom-[-2px] after:left-0 after:right-0 after:h-px after:bg-[#2B6FEB] after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-300"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="nav-cta flex items-center gap-4">
          <a href="#" className="text-xs text-[#8b8b9a] hover:text-white transition-colors duration-200">
            Sign in
          </a>
          <a
            href="#"
            className="btn-magnetic text-xs bg-[#2B6FEB] text-white px-4 py-2 rounded-md font-medium hover:bg-[#3a7fff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B6FEB]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b]"
            style={{ boxShadow: '0 0 20px rgba(43,111,235,0.25)' }}
          >
            Schedule a call
          </a>
        </div>
      </div>
    </nav>
  )
}
