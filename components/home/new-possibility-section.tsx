"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Star, Target, Compass } from "lucide-react"

const pillars = [
  {
    icon: Compass,
    title: "Identidad",
    description: "Redescubre quién eres más allá de tu título profesional"
  },
  {
    icon: Target,
    title: "Estrategia",
    description: "Construye un plan sólido para tu transformación"
  },
  {
    icon: Star,
    title: "Propósito",
    description: "Alinea tu negocio con tu misión de vida"
  }
]

export function NewPossibilitySection() {
  return (
    <section className="py-24 md:py-32 bg-deep-navy relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-royal-purple/10 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-magenta-glow/10 rounded-full blur-3xl -translate-y-1/2" />
      
      {/* Section Divider Top */}
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-sunset-gold text-sm uppercase tracking-widest mb-4">
              Una Nueva Posibilidad
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-soft-champagne leading-tight mb-6">
              <span className="text-balance">Existe una forma diferente de</span>
              <span className="block text-gradient-gold mt-2">rediseñar tu vida profesional</span>
            </h2>
            <p className="text-soft-champagne/70 text-lg max-w-2xl mx-auto leading-relaxed">
              NEXA es un espacio donde estrategia, identidad y propósito se integran 
              para construir negocios extraordinarios liderados por mujeres extraordinarias.
            </p>
          </div>

          {/* Three Pillars */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {pillars.map((pillar, index) => (
              <div
                key={index}
                className="group text-center p-8 rounded-2xl border border-soft-champagne/10 bg-soft-champagne/5 hover:bg-soft-champagne/10 transition-all duration-300"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-royal-purple/20 flex items-center justify-center group-hover:bg-royal-purple/30 transition-colors">
                  <pillar.icon size={28} className="text-royal-purple" />
                </div>
                <h3 className="font-serif text-2xl text-soft-champagne mb-3">
                  {pillar.title}
                </h3>
                <p className="text-soft-champagne/60 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* Promise Statement */}
          <div className="bg-gradient-to-r from-royal-purple/20 via-magenta-glow/20 to-royal-purple/20 rounded-3xl p-8 md:p-12 text-center">
            <h3 className="font-serif text-2xl md:text-3xl text-soft-champagne mb-6">
              No enseñamos a crear cursos online.
            </h3>
            <p className="text-soft-champagne/80 text-lg leading-relaxed max-w-3xl mx-auto mb-8">
              Acompañamos a mujeres profesionales en un proceso de transformación integral 
              donde rediseñan su identidad profesional, construyen una oferta de alto valor 
              y crean negocios rentables alineados con su propósito de vida.
            </p>
            <Button
              size="lg"
              className="bg-sunset-gold hover:bg-sunset-gold/90 text-deep-navy rounded-full px-8 py-6 text-base font-medium"
              asChild
            >
              <Link href="/quienes-somos" className="flex items-center gap-2">
                Conoce Nuestra Historia
                <ArrowRight size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Section Divider Bottom */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  )
}
