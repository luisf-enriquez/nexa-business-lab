"use client"

import { Brain, Heart, Target, Crown, Eye, Lightbulb } from "lucide-react"

const transformations = [
  {
    icon: Eye,
    title: "Claridad de Propósito",
    description: "Descubre tu verdadera vocación y el impacto que estás llamada a crear en el mundo.",
  },
  {
    icon: Brain,
    title: "Reprogramación de Creencias",
    description: "Libérate de patrones limitantes sobre el dinero, el éxito y tu valor profesional.",
  },
  {
    icon: Heart,
    title: "Autoestima Profesional",
    description: "Reconoce tu valor único y desarrolla la confianza para cobrarlo con seguridad.",
  },
  {
    icon: Target,
    title: "Seguridad para Vender",
    description: "Transforma tu relación con las ventas y aprende a mostrar tu valor sin miedo.",
  },
  {
    icon: Lightbulb,
    title: "Alineación Espiritual",
    description: "Conecta tu negocio con un propósito mayor y crea desde la abundancia.",
  },
  {
    icon: Crown,
    title: "Liderazgo Femenino",
    description: "Desarrolla tu capacidad de liderar e inspirar desde tu esencia femenina.",
  },
]

export function TransformationSection() {
  return (
    <section className="py-24 bg-deep-navy relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-royal-purple/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-magenta-glow/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sunset-gold font-medium text-sm uppercase tracking-wider mb-4">
            Dimensión Psicológica y Espiritual
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-soft-champagne mb-6 text-balance">
            NEXA no solo enseña a crear un negocio.{" "}
            <span className="text-gradient-gold">Transforma a la mujer detrás de él.</span>
          </h2>
          <p className="text-soft-champagne/70 text-lg leading-relaxed">
            Nuestro programa incluye talleres y experiencias diseñadas para trabajar tu transformación interna, 
            porque sabemos que el éxito externo comienza con el trabajo interior.
          </p>
        </div>

        {/* Transformation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {transformations.map((item, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-soft-champagne/10 rounded-xl p-8 card-hover group"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-royal-purple/20 to-magenta-glow/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <item.icon className="w-7 h-7 text-sunset-gold" />
              </div>
              <h3 className="font-serif text-xl text-soft-champagne mb-3">
                {item.title}
              </h3>
              <p className="text-soft-champagne/70 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Statement */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-royal-purple/20 to-magenta-glow/20 backdrop-blur-sm border border-soft-champagne/10 rounded-2xl p-8 max-w-3xl">
            <p className="text-soft-champagne text-lg md:text-xl leading-relaxed">
              <span className="text-sunset-gold font-serif">El enfoque NEXA:</span>{" "}
              Transformación interna + Estrategia de negocio + Independencia financiera
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
