"use client"

import { Briefcase, Target, Megaphone, DollarSign, TrendingUp, Users } from "lucide-react"

const modules = [
  {
    icon: Briefcase,
    title: "Creación de Oferta High Ticket",
    description: "Diseña servicios premium que reflejen tu valor y atraigan clientes ideales dispuestos a invertir.",
  },
  {
    icon: Target,
    title: "Posicionamiento Estratégico",
    description: "Define tu nicho, tu mensaje único y tu propuesta de valor diferenciadora en el mercado.",
  },
  {
    icon: Megaphone,
    title: "Marketing Digital",
    description: "Aprende estrategias de visibilidad y atracción de clientes sin depender de tácticas agotadoras.",
  },
  {
    icon: Users,
    title: "Ventas Consultivas",
    description: "Domina conversaciones de venta auténticas que conectan y convierten sin manipulación.",
  },
  {
    icon: DollarSign,
    title: "Finanzas para Negocios",
    description: "Gestiona tus números con claridad, establece precios rentables y construye estabilidad financiera.",
  },
  {
    icon: TrendingUp,
    title: "Estructura de Negocio",
    description: "Crea sistemas y procesos que te permitan escalar sin sacrificar tu bienestar.",
  },
]

export function CurriculumSection() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-royal-purple font-medium text-sm uppercase tracking-wider mb-4">
            Contenido del Programa
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-deep-navy mb-6 text-balance">
            Formación integral para{" "}
            <span className="text-gradient">mujeres empresarias</span>
          </h2>
          <p className="text-deep-navy/70 text-lg leading-relaxed">
            Todo lo que necesitas para construir un negocio rentable, 
            desde la estrategia hasta la ejecución.
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {modules.map((module, index) => (
            <div
              key={index}
              className="group relative bg-soft-champagne/50 rounded-xl p-8 border border-deep-navy/5 hover:border-royal-purple/20 transition-all card-hover"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-royal-purple to-magenta-glow flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <module.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-serif text-xl text-deep-navy mb-3">
                {module.title}
              </h3>
              <p className="text-deep-navy/70 leading-relaxed">
                {module.description}
              </p>
            </div>
          ))}
        </div>

        {/* Results Box */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-deep-navy to-deep-navy/95 rounded-2xl p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-royal-purple/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-magenta-glow/10 rounded-full blur-3xl" />
            
            <div className="relative z-10 text-center">
              <h3 className="font-serif text-2xl text-soft-champagne mb-6">
                Al finalizar NEXA, saldrás con:
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-soft-champagne/10">
                  <p className="text-sunset-gold font-serif text-lg mb-2">Una Oferta Ganadora</p>
                  <p className="text-soft-champagne/70 text-sm">Servicio high ticket definido</p>
                </div>
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-soft-champagne/10">
                  <p className="text-sunset-gold font-serif text-lg mb-2">Negocio Rentable</p>
                  <p className="text-soft-champagne/70 text-sm">Estructura lista para crecer</p>
                </div>
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-soft-champagne/10">
                  <p className="text-sunset-gold font-serif text-lg mb-2">Claridad Estratégica</p>
                  <p className="text-soft-champagne/70 text-sm">Plan de acción definido</p>
                </div>
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-soft-champagne/10">
                  <p className="text-sunset-gold font-serif text-lg mb-2">Independencia</p>
                  <p className="text-soft-champagne/70 text-sm">Libertad financiera real</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
