import HeroSection from '../components/sections/HeroSection'
import MinistryOverview from '../components/sections/MinistryOverview'
import BethelSection from '../components/sections/BethelSection'
import SchoolOfTyrannusSection from '../components/sections/SchoolOfTyrannusSection'
import ScriptureBanner from '../components/sections/ScriptureBanner'
import EvangelismSection from '../components/sections/EvangelismSection'
import CampusSection from '../components/sections/CampusSection'
import { EventsSection, SermonsSection } from '../components/sections/EventsAndSermons'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import CTASection from '../components/sections/CTASection'
import NewsletterSection from '../components/sections/NewsletterSection'

export default function Home() {
  return (
    <>
      <HeroSection />
      <MinistryOverview />
      <BethelSection />
      <SchoolOfTyrannusSection />
      <ScriptureBanner />
      <EvangelismSection />
      <CampusSection />
      <EventsSection />
      <SermonsSection />
      <TestimonialsSection />
      <CTASection />
      <NewsletterSection />
    </>
  )
}
