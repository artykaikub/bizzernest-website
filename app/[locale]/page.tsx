import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { StatsSection } from "@/components/stats-section"
import { AboutSection } from "@/components/about-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { TechAnimationSection } from "@/components/tech-animation-section"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ServicesSection />
      {/* <TechAnimationSection /> */}
      {/* <StatsSection /> */}
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
