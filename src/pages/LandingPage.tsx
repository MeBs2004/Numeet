import { Navbar } from '@/sections/landing/Navbar'
import { Hero } from '@/sections/landing/Hero'
import { Features } from '@/sections/landing/Features'
import { HowItWorks } from '@/sections/landing/HowItWorks'
import { DemoPreview } from '@/sections/landing/DemoPreview'
import { Testimonials } from '@/sections/landing/Testimonials'
import { Footer } from '@/sections/landing/Footer'
import { GradientBackground } from '@/components/GradientBackground'

export function LandingPage() {
  return (
    <div className="relative min-h-screen">
      <GradientBackground />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <DemoPreview />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}
