'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const CLIENTS = [
  'NORTHWIND', 'KESTREL & CO', 'MERIDIAN HEALTH',
  'CARRARA CAPITAL', 'ARGENT GROUP', 'HALCYON FUND',
]

export default function TrustedBy() {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current
      if (!track) return
      const totalWidth = track.scrollWidth / 2
      gsap.set(track, { x: 0 })
      gsap.to(track, {
        x: -totalWidth,
        duration: 22,
        ease: 'none',
        repeat: -1,
      })
    })
    return () => ctx.revert()
  }, [])

  const repeated = [...CLIENTS, ...CLIENTS, ...CLIENTS]

  return (
    <div className="border-t border-b border-white/[0.05] py-5 overflow-hidden">
      <div className="text-center mb-4">
        <span className="text-[9px] font-semibold tracking-[0.28em] text-[#3d3d50] uppercase">
          Trusted by principals at
        </span>
      </div>

      {/* Fade edges */}
      <div className="relative">
        <div
          className="absolute left-0 top-0 bottom-0 w-24 pointer-events-none z-10"
          style={{ background: 'linear-gradient(to right, #09090b, transparent)' }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-24 pointer-events-none z-10"
          style={{ background: 'linear-gradient(to left, #09090b, transparent)' }}
        />

        <div className="overflow-hidden">
          <div ref={trackRef} className="flex items-center gap-14 whitespace-nowrap w-max">
            {repeated.map((name, i) => (
              <span
                key={i}
                className="text-[11px] font-semibold tracking-[0.18em] text-[#3d3d50] hover:text-[#6b6b80] transition-colors duration-500 cursor-default select-none"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
