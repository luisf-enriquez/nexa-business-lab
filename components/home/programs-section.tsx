"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Check, ArrowRight, Star } from "lucide-react"

const programs = [
  {
    level: "Nivel 1",
    name: "NEXA LAB",
    tagline: "Fundamentos de Reinvención",
    description: "El punto de partida perfecto para mujeres que desean iniciar su proceso de transformación profesional.",
    features: [
      "Material pregrabado de alta calidad",
      "Sesiones grupales semanales",
      "Estructura completa de negocio",
      "Creación de oferta rentable",
      "Acceso a comunidad NEXA",
      "Plantillas y recursos descargables"
    ],
    highlighted: false,
    cta: "Conocer NEXA LAB"
  },
  {
    level: "Nivel 2",
    name: "NEXA PRO",
    tagline: "Transformación Acelerada",
    description: "Para mujeres comprometidas con acelerar su transformación y obtener acompañamiento más cercano.",
    features: [
      "Todo lo incluido en NEXA LAB",
      "Mentorías grupales exclusivas",
      "Una sesión privada mensual",
      "Retroalimentación personalizada",
      "Acceso prioritario a eventos",
      "Networking con otras profesionales"
    ],
    highlighted: true,
    cta: "Conocer NEXA PRO"
  },
  {
    level: "Nivel 3",
    name: "NEXA ELITE",
    tagline: "Acompañamiento Premium",
    description: "La experiencia más exclusiva para mujeres que buscan transformación y resultados extraordinarios.",
    features: [
      "Todo lo incluido en NEXA PRO",
      "Mentoría privada semanal",
      "Acompañamiento estratégico personalizado",
      "Acceso directo a la fundadora",
      "Revisión de materiales de marketing",
      "Soporte VIP ilimitado"
    ],
    highlighted: false,
    cta: "Conocer NEXA ELITE"
  }
]

const programContent = [
  "Creación de oferta high ticket",
  "Posicionamiento estratégico",
  "Marketing digital efectivo",
  "Ventas consultivas",
  "Habilidades comerciales",
  "Finanzas básicas para negocios",
  "Estructura de negocio rentable"
]

export function ProgramsSection() {
  return (
    <section className="py-24 md:py-32 bg-soft-champagne relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-royal-purple/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-magenta-glow/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-royal-purple text-sm uppercase tracking-widest mb-4">
              Programa Principal
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-deep-navy leading-tight mb-6">
              <span className="text-balance">Elige tu nivel de</span>
              <span className="block mt-2 text-gradient">transformación</span>
            </h2>
            <p className="text-deep-navy/70 text-lg max-w-2xl mx-auto">
              Tres niveles diseñados para adaptarse a tus necesidades, 
              tu ritmo y tu nivel de compromiso con tu transformación.
            </p>
          </div>

          {/* Programs Grid */}
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {programs.map((program, index) => (
              <div
                key={index}
                className={`relative rounded-3xl p-8 transition-all duration-300 ${
                  program.highlighted 
                    ? 'bg-deep-navy text-soft-champagne shadow-2xl scale-105 lg:scale-110' 
                    : 'bg-white text-deep-navy shadow-sm hover:shadow-lg border border-deep-navy/5'
                }`}
              >
                {/* Popular Badge */}
                {program.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="flex items-center gap-1 bg-sunset-gold text-deep-navy text-xs font-medium px-4 py-1.5 rounded-full">
                      <Star size={12} fill="currentColor" />
                      Más Popular
                    </div>
                  </div>
                )}

                {/* Level Badge */}
                <div className={`text-xs font-medium tracking-widest uppercase mb-4 ${
                  program.highlighted ? 'text-sunset-gold' : 'text-royal-purple'
                }`}>
                  {program.level}
                </div>

                {/* Program Name */}
                <h3 className="font-serif text-3xl mb-2">
                  {program.name}
                </h3>
                <p className={`text-sm mb-4 ${
                  program.highlighted ? 'text-magenta-glow' : 'text-magenta-glow'
                }`}>
                  {program.tagline}
                </p>

                {/* Description */}
                <p className={`leading-relaxed mb-6 ${
                  program.highlighted ? 'text-soft-champagne/70' : 'text-deep-navy/60'
                }`}>
                  {program.description}
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {program.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm">
                      <Check size={16} className={`mt-0.5 flex-shrink-0 ${
                        program.highlighted ? 'text-sunset-gold' : 'text-royal-purple'
                      }`} />
                      <span className={program.highlighted ? 'text-soft-champagne/80' : 'text-deep-navy/70'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  className={`w-full rounded-full py-6 ${
                    program.highlighted 
                      ? 'bg-royal-purple hover:bg-royal-purple/90 text-white' 
                      : 'bg-deep-navy hover:bg-deep-navy/90 text-soft-champagne'
                  }`}
                  asChild
                >
                  <Link href="/aplicar" className="flex items-center justify-center gap-2">
                    {program.cta}
                    <ArrowRight size={16} />
                  </Link>
                </Button>
              </div>
            ))}
          </div>

          {/* Program Content */}
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-deep-navy/5">
            <div className="text-center mb-8">
              <h3 className="font-serif text-2xl text-deep-navy mb-4">
                Contenido del Programa
              </h3>
              <p className="text-deep-navy/60 max-w-2xl mx-auto">
                Todos los niveles incluyen formación completa en las áreas fundamentales 
                para construir un negocio rentable y sostenible.
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {programContent.map((item, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-3 p-4 rounded-xl bg-soft-champagne/50"
                >
                  <div className="w-2 h-2 rounded-full bg-royal-purple flex-shrink-0" />
                  <span className="text-deep-navy/80 text-sm">{item}</span>
                </div>
              ))}
            </div>

            {/* Final Result */}
            <div className="mt-8 pt-8 border-t border-deep-navy/10 text-center">
              <p className="text-deep-navy/70 mb-4">
                <span className="font-medium text-deep-navy">Resultado final:</span> Las participantes salen con una oferta ganadora, 
                un negocio rentable, claridad estratégica e independencia financiera.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
