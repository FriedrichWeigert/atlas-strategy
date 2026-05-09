export default function DashboardMockup() {
  return (
    <div
      className="rounded-xl border border-white/[0.07] overflow-hidden"
      style={{
        background: '#111116',
        boxShadow: '0 0 0 1px rgba(255,255,255,0.04), 0 40px 80px rgba(0,0,0,0.7), 0 0 60px rgba(43,111,235,0.06)',
      }}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/[0.06] bg-[#0e0e12]">
        <div className="flex gap-1.5">
          {['#3d3d50','#3d3d50','#3d3d50'].map((c, i) => (
            <div key={i} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
          ))}
        </div>
        <div className="flex-1 flex justify-center">
          <div className="bg-[#1a1a22] rounded px-3 py-0.5 text-[10px] text-[#5a5a6b] w-52 text-center">
            app.atlas-strategy.com
          </div>
        </div>
      </div>

      <div className="flex" style={{ minHeight: 380 }}>
        {/* ── Left panel ── */}
        <div className="flex-1 border-r border-white/[0.05] flex flex-col min-w-0">
          {/* Notification */}
          <div className="flex items-center gap-2 px-4 py-2 border-b border-white/[0.05] bg-[#0e0e12]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2B6FEB] animate-pulse flex-shrink-0" />
            <span className="text-[10px] text-white/50">Engagement closed</span>
            <div className="ml-auto flex gap-1">
              {[0,1,2].map(i => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#2a2a38]" />
              ))}
            </div>
          </div>

          {/* Globe image */}
          <div className="relative overflow-hidden" style={{ height: 160 }}>
            <div
              className="absolute inset-0"
              style={{
                background: 'radial-gradient(ellipse at 45% 55%, #1a3d70 0%, #0d2040 35%, #060f1e 70%, #09090b 100%)',
              }}
            />
            {/* Globe */}
            <div
              className="absolute"
              style={{
                top: '50%', left: '42%',
                transform: 'translate(-50%,-50%)',
                width: 160, height: 160,
                borderRadius: '50%',
                background: 'radial-gradient(circle at 38% 36%, #2a5fa8 0%, #1a3d6b 28%, #0d2040 58%, #040d1a 100%)',
                boxShadow: 'inset -16px -8px 32px rgba(0,0,0,0.7), 0 0 40px rgba(43,111,235,0.12)',
                opacity: 0.85,
                overflow: 'hidden',
              }}
            >
              {/* Continent silhouettes */}
              <div style={{
                position: 'absolute', inset: 0, opacity: 0.25,
                backgroundImage: `repeating-linear-gradient(
                  -45deg,
                  transparent,
                  transparent 18px,
                  rgba(255,255,255,0.06) 18px,
                  rgba(255,255,255,0.06) 19px
                )`,
              }} />
            </div>
            {/* Gradient overlays */}
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, #111116 0%, transparent 30%, transparent 70%, #111116 100%)' }} />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, transparent 60%, #111116 100%)' }} />
          </div>

          {/* Article */}
          <div className="p-4 flex-1 flex flex-col">
            <div className="text-[9px] text-[#5a5a6b] uppercase tracking-widest mb-1.5">Energy Research</div>
            <div className="text-xs font-semibold text-white/90 mb-1.5 leading-snug">
              The next decade of crude.
            </div>
            <p className="text-[10px] text-[#5a5a6b] leading-relaxed mb-4">
              It may be time to retire carbon allocation across the energy transition.
            </p>
            <div className="mt-auto space-y-2">
              {[
                { label: 'Brent crude', value: '$84.20', delta: '+2.1%', up: true },
                { label: 'Carbon credits', value: '$41.50', delta: '-0.8%', up: false },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between text-[10px]">
                  <span className="text-[#5a5a6b]">{row.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-white/60">{row.value}</span>
                    <span style={{ color: row.up ? '#34d399' : '#f87171' }}>{row.delta}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Right panel ── */}
        <div className="w-72 flex flex-col p-4 gap-3 flex-shrink-0">
          {/* Header */}
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-[#5a5a6b] uppercase tracking-wider">2 of 2026 reviews</span>
            <span
              className="text-[9px] px-2 py-0.5 rounded-full font-semibold"
              style={{ background: 'rgba(52,211,153,0.15)', color: '#34d399' }}
            >
              ACTIVE
            </span>
          </div>

          {/* Profile */}
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold text-white flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #2B6FEB, #1a4db5)' }}
            >
              FW
            </div>
            <div>
              <div className="text-xs font-semibold text-white">Friedrich Weigert</div>
              <div className="text-[9px] text-[#5a5a6b]">Senior Managing Director</div>
            </div>
          </div>

          {/* AUM */}
          <div
            className="rounded-lg p-3 border border-white/[0.05]"
            style={{ background: '#0e0e12' }}
          >
            <div className="text-[9px] text-[#5a5a6b] mb-1">Capital under management</div>
            <div className="text-2xl font-bold text-white tracking-tight">$2.4B</div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-2">
            {[{ val: '14', label: 'Pages reviewed' }, { val: '4', label: 'Engagements' }].map((s) => (
              <div key={s.label} className="rounded-lg p-2.5 border border-white/[0.05]" style={{ background: '#0e0e12' }}>
                <div className="text-lg font-bold text-white">{s.val}</div>
                <div className="text-[9px] text-[#5a5a6b]">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Progress */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[9px]">
              <span className="text-[#5a5a6b]">Completion</span>
              <span className="text-white/50">60%</span>
            </div>
            <div className="h-1 rounded-full overflow-hidden" style={{ background: '#1a1a22' }}>
              <div className="h-full rounded-full" style={{ width: '60%', background: '#2B6FEB' }} />
            </div>
          </div>

          {/* Checklist */}
          <div className="space-y-1.5">
            {[
              { text: 'Strategy memo signed',     done: true },
              { text: 'Policy memo signed',       done: true },
              { text: 'Capital model run',        done: true },
              { text: 'Board seat not drafted',   done: false },
              { text: 'Letter to chair',          done: false },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-2 text-[10px]">
                <div
                  className="w-3.5 h-3.5 rounded-sm flex items-center justify-center flex-shrink-0"
                  style={{
                    background: item.done ? '#2B6FEB' : 'transparent',
                    border: item.done ? 'none' : '1px solid rgba(255,255,255,0.15)',
                  }}
                >
                  {item.done && (
                    <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                      <path d="M1 3l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                <span style={{
                  color: item.done ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.7)',
                  textDecoration: item.done ? 'line-through' : 'none',
                }}>
                  {item.text}
                </span>
              </div>
            ))}
          </div>

          {/* Submit */}
          <button
            className="w-full text-[10px] font-medium py-2 rounded-md mt-auto transition-colors duration-200 hover:opacity-90"
            style={{ background: '#2B6FEB', color: '#fff', boxShadow: '0 0 16px rgba(43,111,235,0.3)' }}
          >
            Submit to board →
          </button>
        </div>
      </div>
    </div>
  )
}
