import { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { DiagnosticTest } from "@/components/diagnostic-test"

export const metadata: Metadata = {
  title: "Test Diagnóstico de Reinvención Profesional | NEXA Business Lab",
  description: "Descubre tu nivel de claridad profesional, alineación con tu carrera y deseo de emprender. Test gratuito de reinvención profesional.",
  keywords: "test reinvención profesional, diagnóstico profesional, evaluar carrera, test emprendimiento mujeres",
}

export default function DiagnosticoPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-deep-navy relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-10 w-96 h-96 bg-royal-purple/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-80 h-80 bg-magenta-glow/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sunset-gold text-sm uppercase tracking-widest mb-4">
              Test Gratuito
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-soft-champagne leading-tight mb-6">
              <span className="text-balance">Diagnóstico de</span>
              <span className="block mt-2 text-gradient">Reinvención Profesional</span>
            </h1>
            <p className="text-soft-champagne/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Descubre en qué punto te encuentras en tu camino de transformación profesional 
              y qué pasos seguir para alcanzar tus metas.
            </p>
          </div>
        </div>
      </section>

      {/* Test Section */}
      <section className="py-16 bg-soft-champagne">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <DiagnosticTest />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
