import { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Check, Lightbulb, Target, Users, Crown, Briefcase, TrendingUp } from "lucide-react"

export const metadata: Metadata = {
  title: "Servicios | NEXA Business Lab",
  description: "Descubre nuestros servicios de transformación profesional: mentoría, consultoría estratégica y programas de reinvención para mujeres profesionales.",
  keywords: "servicios NEXA, mentoría mujeres, consultoría profesional, reinvención profesional, coaching empresarial femenino",
}

const services = [
  {
    icon: Lightbulb,
    title: "Sesión de Claridad Estratégica",
    description: "Una sesión individual intensiva para evaluar tu situación actual, identificar oportunidades y crear un plan de acción claro para tu reinvención profesional.",
    duration: "90 minutos",
    includes: [
      "Análisis de tu situación actual",
      "Identificación de talentos y fortalezas",
      "Evaluación de oportunidades de mercado",
      "Plan de acción personalizado",
      "Grabación de la sesión"
    ],
    cta: "Agendar Sesión"
  },
  {
    icon: Target,
    title: "Diseño de Oferta High Ticket",
    description: "Un proceso guiado para transformar tu experiencia y conocimientos en una oferta de alto valor que resuelva problemas reales y genere ingresos significativos.",
    duration: "4 semanas",
    includes: [
      "Definición de cliente ideal",
      "Estructura de oferta premium",
      "Estrategia de pricing",
      "Material de ventas",
      "Sesiones de revisión semanal"
    ],
    cta: "Conocer Más"
  },
  {
    icon: TrendingUp,
    title: "Consultoría de Posicionamiento",
    description: "Desarrolla tu marca personal y posiciónate como experta en tu industria. Construye la autoridad necesaria para atraer clientes premium.",
    duration: "6 semanas",
    includes: [
      "Estrategia de marca personal",
      "Plan de contenido",
      "Optimización de perfiles",
      "Estrategia de visibilidad",
      "Mentoría quincenal"
    ],
    cta: "Solicitar Info"
  }
]

const corporateServices = [
  {
    icon: Users,
    title: "Talleres para Empresas",
    description: "Programas de desarrollo para equipos femeninos en temas de liderazgo, comunicación y desarrollo profesional.",
  },
  {
    icon: Crown,
    title: "Programas de Liderazgo",
    description: "Formación especializada para mujeres en posiciones de liderazgo o en camino a serlo.",
  },
  {
    icon: Briefcase,
    title: "Consultoría Organizacional",
    description: "Asesoría para empresas que desean potenciar el talento femenino y crear culturas más inclusivas.",
  }
]

export default function ServiciosPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-deep-navy relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-96 h-96 bg-royal-purple/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-magenta-glow/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sunset-gold text-sm uppercase tracking-widest mb-4">
              Nuestros Servicios
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-soft-champagne leading-tight mb-6">
              <span className="text-balance">Soluciones de transformación</span>
              <span className="block mt-2 text-gradient-gold">para cada etapa de tu camino</span>
            </h1>
            <p className="text-soft-champagne/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Ya sea que estés comenzando tu reinvención o llevando tu negocio al siguiente nivel, 
              tenemos el servicio adecuado para ti.
            </p>
          </div>
        </div>
      </section>

      {/* Individual Services */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-royal-purple text-sm uppercase tracking-widest mb-4">
                Servicios Individuales
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-deep-navy mb-6">
                Acompañamiento personalizado para tu transformación
              </h2>
            </div>

            <div className="space-y-8">
              {services.map((service, index) => (
                <div key={index} className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-deep-navy/5 card-hover">
                  <div className="grid lg:grid-cols-3 gap-8">
                    {/* Service Info */}
                    <div className="lg:col-span-2">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-14 h-14 rounded-2xl bg-royal-purple/10 flex items-center justify-center flex-shrink-0">
                          <service.icon size={28} className="text-royal-purple" />
                        </div>
                        <div>
                          <h3 className="font-serif text-2xl text-deep-navy">{service.title}</h3>
                          <p className="text-magenta-glow text-sm">{service.duration}</p>
                        </div>
                      </div>
                      <p className="text-deep-navy/70 leading-relaxed mb-6">
                        {service.description}
                      </p>
                    </div>

                    {/* Includes */}
                    <div className="bg-soft-champagne/50 rounded-2xl p-6">
                      <h4 className="font-medium text-deep-navy mb-4">Incluye:</h4>
                      <ul className="space-y-3">
                        {service.includes.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-deep-navy/70">
                            <Check size={16} className="text-royal-purple mt-0.5 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <Button
                        className="w-full mt-6 bg-deep-navy hover:bg-deep-navy/90 text-soft-champagne rounded-full"
                        asChild
                      >
                        <Link href="/contacto">{service.cta}</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Program CTA */}
      <section className="py-24 bg-deep-navy relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-royal-purple/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-magenta-glow/20 rounded-full blur-3xl" />
        </div>
        <div className="absolute top-0 left-0 right-0 section-divider" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sunset-gold text-sm uppercase tracking-widest mb-4">
              Transformación Completa
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-soft-champagne leading-tight mb-6">
              ¿Buscas un proceso de transformación integral?
            </h2>
            <p className="text-soft-champagne/70 text-lg max-w-2xl mx-auto mb-8">
              Nuestro programa NEXA Business Lab es la experiencia más completa para mujeres 
              que desean reinventarse profesionalmente y crear su independencia financiera.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-royal-purple hover:bg-royal-purple/90 text-white rounded-full px-8"
                asChild
              >
                <Link href="/academia" className="flex items-center gap-2">
                  Conocer el Programa
                  <ArrowRight size={18} />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-soft-champagne/30 text-soft-champagne hover:bg-soft-champagne/10 hover:text-soft-champagne rounded-full px-8"
                asChild
              >
                <Link href="/contacto">
                  Aplicar a NEXA
                </Link>
              </Button>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 section-divider" />
      </section>

      {/* Corporate Services */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-royal-purple text-sm uppercase tracking-widest mb-4">
                Servicios Corporativos
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-deep-navy mb-6">
                Potencia el talento femenino en tu organización
              </h2>
              <p className="text-deep-navy/70 text-lg max-w-2xl mx-auto">
                Programas diseñados para empresas que comprenden el valor de desarrollar 
                y empoderar a sus equipos femeninos.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {corporateServices.map((service, index) => (
                <div key={index} className="bg-white rounded-2xl p-8 shadow-sm border border-deep-navy/5 card-hover text-center">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-magenta-glow/10 flex items-center justify-center mb-6">
                    <service.icon size={32} className="text-magenta-glow" />
                  </div>
                  <h3 className="font-serif text-xl text-deep-navy mb-3">{service.title}</h3>
                  <p className="text-deep-navy/60 text-sm leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button
                variant="outline"
                className="border-deep-navy/20 text-deep-navy hover:bg-deep-navy/5 rounded-full px-8"
                asChild
              >
                <Link href="/contacto">
                  Solicitar información corporativa
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-24 bg-deep-navy relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 section-divider" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl text-soft-champagne mb-6">
              ¿Tienes preguntas sobre nuestros servicios?
            </h2>
            <p className="text-soft-champagne/70 mb-8">
              Agenda una llamada gratuita de 15 minutos y resolvemos todas tus dudas.
            </p>
            <Button
              size="lg"
              className="bg-sunset-gold hover:bg-sunset-gold/90 text-deep-navy rounded-full px-8"
              asChild
            >
              <a href="https://calendly.com/nexabussinesslab/30min" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                Agendar Llamada Gratuita
                <ArrowRight size={18} />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
