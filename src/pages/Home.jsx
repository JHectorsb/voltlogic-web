import Hero from '../components/sections/Hero'
import ProductsSection from '../components/sections/ProductsSection'
import ServiceDetailsSection from '../components/sections/ServiceDetailsSection'
import ProcessSection from '../components/sections/ProcessSection'
import AboutSection from '../components/sections/AboutSection'
import FaqSection from '../components/sections/FaqSection'

export default function Home() {
  return (
    <>
      <Hero />
      <ProductsSection />
      <ServiceDetailsSection />
      <ProcessSection />
      <AboutSection />
      <FaqSection />
    </>
  )
}