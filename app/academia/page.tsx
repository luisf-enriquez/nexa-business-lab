import { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Check, Star, Briefcase, Target, Megaphone, Users, DollarSign, TrendingUp, Brain, Heart, Eye, Lightbulb, Crown } from "lucide-react"

export const metadata: Metadata = {
  title: "Academia | NEXA Business Lab",
  description: "Descubre los programas de NEXA Business Lab: NEXA LAB, NEXA PRO y NEXA ELITE. Transformación profesional premium para mujeres emprendedoras.",
}

const programs = [
  {
    id: "nexa-lab",
    level: "Nivel 1",
    name: "NEXA LAB",
    tagline: "Fundamentos de Reinvención",
    description: "El punto de partida perfecto para mujeres que desean iniciar su proceso de transformación profesional y construir las bases de su negocio.",
    features: [
      "Material pregrabado de alta calidad",
      "Sesiones grupales semanales",
      "Estructura completa de negocio",
      "Creación de oferta rentable",
      "Acceso a comunidad NEXA",
      "Plantillas y recursos descargables",
      "Acceso por 12 meses"
    ],
    highlighted: false,
  },
  {
    id: "nexa-pro",
    level: "Nivel 2",
    name: "NEXA PRO",
    tagline: "Transformación Acelerada",
    description: "Para mujeres comprometidas con acelerar su transformación y obtener acompañamiento más cercano con mentorías personalizadas.",
    features: [
      "Todo lo incluido en NEXA LAB",
      "Mentorías grupales exclusivas",
      "Una sesión privada mensual",
      "Retroalimentación personalizada",
      "Acceso prioritario a eventos",
      "Networking con otras profesionales",
      "Revisión de oferta personalizada"
    ],
    highlighted: true,
  },
  {
    id: "nexa-elite",
    level: "Nivel 3",
    name: "NEXA ELITE",
    tagline: "Acompañamiento Premium",
    description: "La experiencia más exclusiva para mujeres que buscan transformación profunda, resultados acelerados y acompañamiento estratégico personalizado.",
    features: [
      "Todo lo incluido en NEXA PRO",
      "Mentoría privada semanal",
      "Acompañamiento estratégico 1:1",
      "Acceso directo a la fundadora",
      "Revisión de materiales de marketing",
      "Plan de escalamiento personalizado",
      "Soporte VIP ilimitado"
    ],
    highlighted: false,
  }
]

const curriculum = [
  {
    icon: Briefcase,
    title: "Creación de Oferta High Ticket",
    description: "Diseña servicios premium que reflejen tu valor y atraigan clientes ideales dispuestos a invertir."
  },
  {
    icon: Target,
    title: "Posicionamiento Estratégico",
    description: "Define tu nicho, tu mensaje único y tu propuesta de valor diferenciadora en el mercado."
  },
  {
    icon: Megaphone,
    title: "Marketing Digital",
    description: "Aprende estrategias de visibilidad y atracción de clientes sin depender de tácticas agotadoras."
  },
  {
    icon: Users,
    title: "Ventas Consultivas",
    description: "Domina conversaciones de venta auténticas que conectan y convierten sin manipulación."
  },
  {
    icon: DollarSign,
    title: "Finanzas para Negocios",
    description: "Gestiona tus números con claridad, establece precios rentables y construye estabilidad financiera."
  },
  {
    icon: TrendingUp,
    title: "Estructura de Negocio",
    description: "Crea sistemas y procesos que te permitan escalar sin sacrificar tu bienestar."
  }
]

const transformation = [
  {
    icon: Eye,
    title: "Claridad de Propósito",
    description: "Descubre tu verdadera vocación y el impacto que estás llamada a crear."
  },
  {
    icon: Brain,
    title: "Reprogramación de Creencias",
    description: "Libérate de patrones limitantes sobre el dinero, el éxito y tu valor."
  },
  {
    icon: Heart,
    title: "Autoestima Profesional",
    description: "Reconoce tu valor único y desarrolla confianza para cobrarlo."
  },
  {
    icon: Lightbulb,
    title: "Seguridad para Vender",
    description: "Transforma tu relación con las ventas y muéstrate sin miedo."
  },
  {
    icon: Crown,
    title: "Liderazgo Femenino",
    description: "Desarrolla tu capacidad de liderar desde tu esencia femenina."
  },
  {
    icon: Star,
    title: "Alineación Espiritual",
    description: "Conecta tu negocio con un propósito mayor y crea desde la abundancia."
  }
]

export default function AcademiaPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-deep-navy overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-royal-purple/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-magenta-glow/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sunset-gold text-sm uppercase tracking-widest mb-4">
              Academia NEXA
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-soft-champagne leading-tight mb-6 text-balance">
              El programa de{" "}
              <span className="text-gradient-gold">transformación profesional</span>{" "}
              más completo
            </h1>
            <p className="text-soft-champagne/80 text-lg md:text-xl leading-relaxed">
              Tres niveles diseñados para acompañarte en cada etapa de tu evolución 
              profesional, desde los fundamentos hasta el escalamiento de tu negocio.
            </p>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-soft-champagne to-transparent" />
      </section>

      {/* Programs Section */}
      <section id="programas" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-royal-purple text-sm uppercase tracking-widest mb-4">
                Elige Tu Nivel
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-deep-navy leading-tight mb-6">
                Tres caminos hacia tu{" "}
transformación
              </h2>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {programs.map((program) => (
                <div
                  key={program.id}
                  id={program.id}
                  className={`relative rounded-3xl p-8 transition-all duration-300 ${
                    program.highlighted 
                      ? 'bg-deep-navy text-soft-champagne shadow-2xl lg:scale-105' 
                      : 'bg-white text-deep-navy shadow-sm border border-deep-navy/5'
                  }`}
                >
                  {program.highlighted && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <div className="flex items-center gap-1 bg-sunset-gold text-deep-navy text-xs font-medium px-4 py-1.5 rounded-full">
                        <Star size={12} fill="currentColor" />
                        Más Popular
                      </div>
                    </div>
                  )}

                  <div className={`text-xs font-medium tracking-widest uppercase mb-4 ${
                    program.highlighted ? 'text-sunset-gold' : 'text-royal-purple'
                  }`}>
                    {program.level}
                  </div>

                  <h3 className="font-serif text-3xl mb-2">{program.name}</h3>
                  <p className="text-magenta-glow text-sm mb-4">{program.tagline}</p>

                  <p className={`leading-relaxed mb-6 ${
                    program.highlighted ? 'text-soft-champagne/70' : 'text-deep-navy/60'
                  }`}>
                    {program.description}
                  </p>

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

                  <Button
                    className={`w-full rounded-full py-6 ${
                      program.highlighted 
                        ? 'bg-gradient-to-r from-royal-purple to-magenta-glow hover:opacity-90 text-white' 
                        : 'bg-deep-navy hover:bg-deep-navy/90 text-soft-champagne'
                    }`}
                    asChild
                  >
                    <Link href="/contacto">
                      Aplicar Ahora
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-royal-purple text-sm uppercase tracking-widest mb-4">
                Contenido del Programa
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-deep-navy leading-tight mb-6">
                Formación integral en{" "}
estrategia de negocios
              </h2>
              <p className="text-deep-navy/70 text-lg max-w-2xl mx-auto">
                Todo lo que necesitas para construir un negocio rentable, 
                desde la estrategia hasta la ejecución.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {curriculum.map((module, index) => (
                <div
                  key={index}
                  className="bg-soft-champagne/50 rounded-2xl p-8 border border-deep-navy/5 card-hover"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-royal-purple to-magenta-glow flex items-center justify-center mb-6">
                    <module.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-serif text-xl text-deep-navy mb-3">{module.title}</h3>
                  <p className="text-deep-navy/70 leading-relaxed">{module.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Transformation Section */}
      <section className="py-24 bg-deep-navy relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-royal-purple/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-magenta-glow/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-sunset-gold text-sm uppercase tracking-widest mb-4">
                Dimensión Psicológica y Espiritual
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-soft-champagne leading-tight mb-6">
                También trabajamos tu{" "}
                <span className="text-gradient-gold">transformación interna</span>
              </h2>
              <p className="text-soft-champagne/70 text-lg max-w-2xl mx-auto">
                El éxito externo comienza con el trabajo interior. 
                Por eso incluimos talleres y experiencias diseñadas para tu crecimiento personal.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {transformation.map((item, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-sm border border-soft-champagne/10 rounded-xl p-8 card-hover"
                >
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-royal-purple/20 to-magenta-glow/20 flex items-center justify-center mb-6">
                    <item.icon className="w-7 h-7 text-sunset-gold" />
                  </div>
                  <h3 className="font-serif text-xl text-soft-champagne mb-3">{item.title}</h3>
                  <p className="text-soft-champagne/70 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <div className="inline-block bg-gradient-to-r from-royal-purple/20 to-magenta-glow/20 backdrop-blur-sm border border-soft-champagne/10 rounded-2xl p-8 max-w-3xl">
                <p className="text-soft-champagne text-lg md:text-xl leading-relaxed">
                  <span className="text-sunset-gold font-serif">El enfoque NEXA:</span>{" "}
                  Transformación interna + Estrategia de negocio + Independencia financiera
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-deep-navy to-deep-navy/95 rounded-3xl p-10 md:p-16 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-royal-purple/20 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-magenta-glow/10 rounded-full blur-3xl" />
              
              <div className="relative z-10 text-center">
                <h3 className="font-serif text-2xl md:text-3xl text-soft-champagne mb-6">
                  Al finalizar NEXA, saldrás con:
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { title: "Una Oferta Ganadora", desc: "Servicio high ticket definido" },
                    { title: "Negocio Rentable", desc: "Estructura lista para crecer" },
                    { title: "Claridad Estratégica", desc: "Plan de acción definido" },
                    { title: "Independencia", desc: "Libertad financiera real" }
                  ].map((result, index) => (
                    <div key={index} className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-soft-champagne/10">
                      <p className="text-sunset-gold font-serif text-lg mb-2">{result.title}</p>
                      <p className="text-soft-champagne/70 text-sm">{result.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl text-deep-navy leading-tight mb-6 text-balance">
              ¿No sabes qué nivel es el{" "}
ideal para ti?
            </h2>
            <p className="text-deep-navy/70 text-lg mb-10">
              Realiza nuestro test diagnóstico gratuito o agenda una cita estratégica 
              para que te ayudemos a elegir el camino correcto.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-royal-purple to-magenta-glow hover:opacity-90 text-white rounded-full px-8 py-6 btn-premium"
                asChild
              >
                <Link href="/diagnostico">
                  Realizar Test Diagnóstico
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-deep-navy text-deep-navy hover:bg-deep-navy hover:text-soft-champagne rounded-full px-8 py-6"
                asChild
              >
                <a href="https://calendly.com/nexabussinesslab/30min" target="_blank" rel="noopener noreferrer">
                  Agenda tu Cita Estratégica
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-deep-navy text-deep-navy hover:bg-deep-navy hover:text-soft-champagne rounded-full px-8 py-6"
                asChild
              >
                <a href="https://wa.me/573234996659" target="_blank" rel="noopener noreferrer">
                  Escríbenos por WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
