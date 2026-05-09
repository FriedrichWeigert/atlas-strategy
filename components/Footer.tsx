const LINKS: Record<string, string[]> = {
  Practices: ['Strategy', 'Policy', 'Capital', 'Restructuring'],
  Firm:      ['About', 'Case Studies', 'Contact', 'Unthread'],
  Insights:  ['The Annual', 'Weekly Briefings', 'Unthread'],
  Offices:   ['New York', 'London', 'Zurich', 'São Paulo'],
}

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.05] pt-14 pb-8" style={{ background: '#09090b' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 mb-14">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-5 h-5 rounded-full border border-[#2B6FEB]/60 flex items-center justify-center"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-[#2B6FEB]" />
              </div>
              <span className="text-sm font-semibold text-white">Atlas</span>
            </div>
            <p className="text-xs text-[#5a5a6b] leading-[1.7] max-w-[180px]">
              We advise a small number of leaders on the questions that define the next decade.
            </p>
          </div>

          {/* Columns */}
          {Object.entries(LINKS).map(([col, items]) => (
            <div key={col}>
              <div className="text-[9px] font-semibold tracking-[0.18em] text-[#3d3d50] uppercase mb-4">
                {col}
              </div>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-xs text-[#5a5a6b] hover:text-white transition-colors duration-200"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.05] pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-[#3d3d50]">
            © 2026 Atlas Strategy Group. All rights reserved.
          </p>
          <div className="flex gap-5">
            {['Privacy', 'Terms', 'Modern Slavery Act'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[10px] text-[#3d3d50] hover:text-[#5a5a6b] transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
