import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { ProblemSection } from "@/components/home/problem-section"
import { NewPossibilitySection } from "@/components/home/new-possibility-section"
import { MethodSection } from "@/components/home/method-section"
import { TransformationSection } from "@/components/home/transformation-section"
import { ProgramsSection } from "@/components/home/programs-section"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { FAQSection } from "@/components/home/faq-section"
import { CTASection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <ProblemSection />
      <NewPossibilitySection />
      <MethodSection />
      <TransformationSection />
      <ProgramsSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  )
}
