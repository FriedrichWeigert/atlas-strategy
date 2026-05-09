import Navbar       from '@/components/Navbar'
import Hero         from '@/components/Hero'
import TrustedBy    from '@/components/TrustedBy'
import WhatWeDo     from '@/components/WhatWeDo'
import TheAnnual    from '@/components/TheAnnual'
import QuoteSection from '@/components/QuoteSection'
import CaseStudies  from '@/components/CaseStudies'
import CtaSection   from '@/components/CtaSection'
import Footer       from '@/components/Footer'
import CursorGlow   from '@/components/CursorGlow'

export default function Home() {
  return (
    <main className="bg-[#09090b] text-white overflow-x-hidden">
      <CursorGlow />
      <Navbar />
      <Hero />
      <TrustedBy />
      <WhatWeDo />
      <TheAnnual />
      <QuoteSection />
      <CaseStudies />
      <CtaSection />
      <Footer />
    </main>
  )
}
