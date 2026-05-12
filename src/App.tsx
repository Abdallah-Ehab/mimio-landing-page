import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ClientLogos from './components/ClientLogos'
import FeaturedWork from './components/FeaturedWork'
import CampaignSpotlight from './components/CampaignSpotlight'
import BlogSection from './components/BlogSection'
import PressSection from './components/PressSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-white text-black-bg font-[family-name:var(--font-body)] antialiased overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <ClientLogos />
      <FeaturedWork />
      <CampaignSpotlight />
      <BlogSection />
      <PressSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
