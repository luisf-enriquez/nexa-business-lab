"use client"

import { Lightbulb, Rocket, Crown } from "lucide-react"

const dimensions = [
  {
    icon: Lightbulb,
    phase: "Fase 1",
    title: "IDENTIDAD",
    subtitle: "Redescubrimiento Profesional",
    description: "Reconectas con tu esencia, descubres tu valor único y defines la profesional que deseas ser.",
    features: [
      "Claridad de propósito y visión",
      "Identificación de talentos únicos",
      "Reprogramación de creencias limitantes",
      "Definición de posicionamiento"
    ],
    color: "royal-purple"
  },
  {
    icon: Rocket,
    phase: "Fase 2",
    title: "NEGOCIO",
    subtitle: "Construcción Estratégica",
    description: "Transformas tu experiencia en una oferta rentable y construyes las bases de un negocio sólido.",
    features: [
      "Creación de oferta high ticket",
      "Estrategia de marketing digital",
      "Sistema de ventas consultivas",
      "Estructura de negocio rentable"
    ],
    color: "magenta-glow"
  },
  {
    icon: Crown,
    phase: "Fase 3",
    title: "EXPANSIÓN",
    subtitle: "Liderazgo & Crecimiento",
    description: "Escalas tu negocio, desarrollas tu liderazgo y creas verdadera independencia financiera.",
    features: [
      "Sistemas de escalabilidad",
      "Desarrollo de liderazgo femenino",
      "Gestión financiera estratégica",
      "Expansión de impacto"
    ],
    color: "sunset-gold"
  }
]

export function MethodSection() {
  return (
    <section className="py-24 md:py-32 bg-soft-champagne relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-royal-purple/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-magenta-glow/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-royal-purple text-sm uppercase tracking-widest mb-4">
              El Método NEXA
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-deep-navy leading-tight mb-6">
              <span className="text-balance">Tres dimensiones de</span>
              <span className="block mt-2">
                <span className="text-gradient">transformación integral</span>
              </span>
            </h2>
            <p className="text-deep-navy/70 text-lg max-w-2xl mx-auto">
              Un proceso diseñado para trabajar simultáneamente tu transformación interna, 
              tu estrategia de negocio y tu expansión como líder.
            </p>
          </div>

          {/* Dimensions Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {dimensions.map((dimension, index) => (
              <div
                key={index}
                className="group bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-deep-navy/5 card-hover"
              >
                {/* Phase Badge */}
                <div className="flex items-center justify-between mb-6">
                  <span className={`text-xs font-medium tracking-widest uppercase px-3 py-1 rounded-full ${
                    dimension.color === 'royal-purple' ? 'bg-royal-purple/10 text-royal-purple' :
                    dimension.color === 'magenta-glow' ? 'bg-magenta-glow/10 text-magenta-glow' :
                    'bg-sunset-gold/20 text-sunset-gold'
                  }`}>
                    {dimension.phase}
                  </span>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    dimension.color === 'royal-purple' ? 'bg-royal-purple/10' :
                    dimension.color === 'magenta-glow' ? 'bg-magenta-glow/10' :
                    'bg-sunset-gold/20'
                  }`}>
                    <dimension.icon size={24} className={
                      dimension.color === 'royal-purple' ? 'text-royal-purple' :
                      dimension.color === 'magenta-glow' ? 'text-magenta-glow' :
                      'text-sunset-gold'
                    } />
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-serif text-2xl text-deep-navy mb-1">
                  {dimension.title}
                </h3>
                <p className={`text-sm mb-4 ${
                  dimension.color === 'royal-purple' ? 'text-royal-purple' :
                  dimension.color === 'magenta-glow' ? 'text-magenta-glow' :
                  'text-sunset-gold'
                }`}>
                  {dimension.subtitle}
                </p>

                {/* Description */}
                <p className="text-deep-navy/60 leading-relaxed mb-6">
                  {dimension.description}
                </p>

                {/* Features List */}
                <ul className="space-y-3">
                  {dimension.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm text-deep-navy/70">
                      <div className={`w-1.5 h-1.5 rounded-full ${
                        dimension.color === 'royal-purple' ? 'bg-royal-purple' :
                        dimension.color === 'magenta-glow' ? 'bg-magenta-glow' :
                        'bg-sunset-gold'
                      }`} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Connection Line (Desktop) */}
          <div className="hidden lg:block relative mt-8">
            <div className="absolute left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-royal-purple via-magenta-glow to-sunset-gold top-0" />
          </div>
        </div>
      </div>
    </section>
  )
}
