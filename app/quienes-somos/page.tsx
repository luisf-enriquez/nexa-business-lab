import { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Heart, Target, Sparkles, Award, Users, Lightbulb } from "lucide-react"

export const metadata: Metadata = {
  title: "Quiénes Somos | NEXA Business Lab",
  description: "Conoce la historia detrás de NEXA Business Lab y nuestra misión de ayudar a mujeres talentosas a rediseñar su vida profesional.",
}

const values = [
  {
    icon: Heart,
    title: "Autenticidad",
    description: "Creemos en construir negocios que reflejen la verdadera esencia de cada mujer, sin máscaras ni imitaciones."
  },
  {
    icon: Target,
    title: "Excelencia",
    description: "Nos comprometemos con la calidad en cada aspecto de nuestro programa y en el acompañamiento a cada participante."
  },
  {
    icon: Sparkles,
    title: "Transformación",
    description: "Entendemos que el verdadero cambio viene de adentro hacia afuera. Trabajamos la mentalidad tanto como la estrategia."
  },
  {
    icon: Users,
    title: "Comunidad",
    description: "Creemos en el poder de las mujeres que se apoyan mutuamente. NEXA es una hermandad de empresarias."
  },
  {
    icon: Lightbulb,
    title: "Innovación",
    description: "Combinamos metodologías probadas con enfoques innovadores para crear resultados extraordinarios."
  },
  {
    icon: Award,
    title: "Integridad",
    description: "Operamos con transparencia y honestidad. Prometemos solo lo que podemos cumplir y cumplimos lo que prometemos."
  }
]

export default function QuienesSomosPage() {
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
              Nuestra Historia
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-soft-champagne leading-tight mb-6 text-balance">
              Detrás de NEXA hay una{" "}
              <span className="text-gradient-gold">misión de transformación</span>
            </h1>
            <p className="text-soft-champagne/80 text-lg md:text-xl leading-relaxed">
              Somos un laboratorio de reinvención profesional para mujeres que saben 
              que están hechas para más y están listas para construirlo.
            </p>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-soft-champagne to-transparent" />
      </section>

      {/* Founder Story Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Story Content */}
              <div>
                <p className="text-royal-purple text-sm uppercase tracking-widest mb-4">
                  La Fundadora
                </p>
                <h2 className="font-serif text-3xl md:text-4xl text-deep-navy leading-tight mb-6">
                  Una vocación nacida de la{" "}
experiencia
                </h2>
                <div className="space-y-6 text-deep-navy/70 leading-relaxed">
                  <p>
                    NEXA Business Lab nació de una observación que se convirtió en vocación: 
                    <strong className="text-deep-navy"> durante años vi a mujeres increíblemente talentosas 
                    sintiéndose invisibles, poco valoradas o atrapadas en carreras que ya no representaban 
                    quienes eran.</strong>
                  </p>
                  <p>
                    Mujeres con una experiencia invaluable, con conocimientos únicos, con un potencial 
                    enorme... pero que no sabían cómo convertir todo eso en un negocio propio. 
                    Que no se atrevían a dar el salto. Que dudaban de su valor.
                  </p>
                  <p>
                    <strong className="text-deep-navy">Hoy mi misión es clara:</strong> ayudar a esas mujeres a rediseñar 
                    su vida profesional, reconocer su valor y construir negocios extraordinarios 
                    alineados con su propósito y talentos.
                  </p>
                  <p>
                    NEXA no es solo un programa de negocios. Es un espacio de transformación integral 
                    donde estrategia, identidad y propósito se integran para crear resultados 
                    verdaderamente extraordinarios.
                  </p>
                </div>
              </div>

              {/* Visual Element */}
              <div className="relative">
                <div className="bg-gradient-to-br from-deep-navy to-deep-navy/90 rounded-3xl p-10 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-royal-purple/20 rounded-full blur-2xl" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-magenta-glow/10 rounded-full blur-2xl" />
                  
                  <div className="relative z-10">
                    <blockquote className="text-soft-champagne text-lg md:text-xl leading-relaxed italic mb-8">
                      &ldquo;Mi mayor satisfacción es ver a una mujer que llegó sintiéndose perdida, 
                      transformarse en una empresaria segura, próspera y alineada con su propósito.&rdquo;
                    </blockquote>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-royal-purple to-magenta-glow flex items-center justify-center text-white font-serif text-xl">
                        N
                      </div>
                      <div>
                        <p className="text-soft-champagne font-serif text-lg">Fundadora</p>
                        <p className="text-sunset-gold text-sm">NEXA Business Lab</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Mission */}
              <div className="bg-soft-champagne/50 rounded-3xl p-10 border border-deep-navy/5">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-royal-purple to-magenta-glow flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-serif text-2xl text-deep-navy mb-4">Nuestra Misión</h3>
                <p className="text-deep-navy/70 leading-relaxed">
                  Acompañar a mujeres profesionales en su proceso de reinvención, 
                  ayudándolas a transformar su experiencia y talentos en negocios rentables 
                  alineados con su propósito, creando así verdadera independencia financiera 
                  y realización profesional.
                </p>
              </div>

              {/* Vision */}
              <div className="bg-deep-navy rounded-3xl p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-royal-purple/20 rounded-full blur-2xl" />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-full bg-sunset-gold/20 flex items-center justify-center mb-6">
                    <Sparkles className="w-7 h-7 text-sunset-gold" />
                  </div>
                  <h3 className="font-serif text-2xl text-soft-champagne mb-4">Nuestra Visión</h3>
                  <p className="text-soft-champagne/70 leading-relaxed">
                    Convertirnos en el referente latinoamericano de transformación profesional 
                    femenina, creando una comunidad de mujeres empresarias que lideran con 
                    propósito, prosperan con integridad e inspiran a otras a hacer lo mismo.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-royal-purple text-sm uppercase tracking-widest mb-4">
                Lo Que Nos Guía
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-deep-navy leading-tight mb-6">
                Nuestros Valores
              </h2>
              <p className="text-deep-navy/70 text-lg max-w-2xl mx-auto">
                Estos principios definen cómo operamos, cómo acompañamos y cómo construimos 
                nuestra comunidad de mujeres extraordinarias.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 border border-deep-navy/5 card-hover"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-royal-purple/10 to-magenta-glow/10 flex items-center justify-center mb-6">
                    <value.icon className="w-6 h-6 text-royal-purple" />
                  </div>
                  <h3 className="font-serif text-xl text-deep-navy mb-3">{value.title}</h3>
                  <p className="text-deep-navy/70 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-deep-navy relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-royal-purple/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-magenta-glow/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl text-soft-champagne leading-tight mb-6 text-balance">
              ¿Lista para ser parte de la comunidad{" "}
              <span className="text-gradient-gold">NEXA</span>?
            </h2>
            <p className="text-soft-champagne/70 text-lg mb-10">
              Da el primer paso hacia tu transformación profesional. 
              Descubre cómo NEXA puede ayudarte a construir el negocio de tus sueños.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-royal-purple to-magenta-glow hover:opacity-90 text-white rounded-full px-8 py-6 btn-premium"
                asChild
              >
                <Link href="/contacto">
                  Aplicar a NEXA
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-sunset-gold text-sunset-gold hover:bg-sunset-gold hover:text-deep-navy rounded-full px-8 py-6"
                asChild
              >
                <a href="https://calendly.com/nexabussinesslab/30min" target="_blank" rel="noopener noreferrer">
                  Agenda tu Cita Estratégica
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
