import Navbar from '@/components/Navbar'
import PremiumBackground from '@/components/PremiumBackground'
import HeroSection from '@/components/HeroSection'
import PartnersSection from '@/components/PartnersSection'
import PromotionsSection from '@/components/PromotionsSection'
import ProductsGrid from '@/components/ProductsGrid'
import ContactCtaSection from '@/components/ContactCtaSection'
import TrustSignals from '@/components/TrustSignals'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function HomePage() {
  return (
    <main className="overflow-x-hidden">
      <PremiumBackground />
      <Navbar />
      <HeroSection />
      <PartnersSection />
      <PromotionsSection />
      <ProductsGrid />
      <ContactCtaSection />
      <TrustSignals />
      <ContactSection />
      <Footer />
    </main>
  )
}
