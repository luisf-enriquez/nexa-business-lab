import { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import Link from "next/link"
import { Mail, Calendar, Instagram, Facebook, Linkedin, Youtube, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Contacto | NEXA Business Lab",
  description: "Agenda tu cita estratégica gratuita o contáctanos para resolver tus dudas sobre nuestros programas de transformación profesional.",
}

const socialLinks = [
  { href: "https://instagram.com/nexabusinesslab", icon: Instagram, label: "Instagram" },
  { href: "https://facebook.com/nexabusinesslab", icon: Facebook, label: "Facebook" },
  { href: "https://linkedin.com/company/nexabusinesslab", icon: Linkedin, label: "LinkedIn" },
  { href: "https://youtube.com/@nexabusinesslab", icon: Youtube, label: "YouTube" },
]

export default function ContactoPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-deep-navy overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-royal-purple/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-magenta-glow/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sunset-gold text-sm uppercase tracking-widest mb-4">
              Contacto
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-soft-champagne leading-tight mb-6 text-balance">
              Conversemos sobre tu{" "}
              <span className="text-gradient">transformación</span>
            </h1>
            <p className="text-soft-champagne/80 text-lg md:text-xl leading-relaxed">
              El primer paso hacia tu reinvención profesional es una conversación. 
              Estamos aquí para acompañarte.
            </p>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-soft-champagne to-transparent" />
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-soft-champagne">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Contact Form */}
              <div>
                <h2 className="font-serif text-2xl md:text-3xl text-deep-navy mb-6">
                  Agenda tu Cita Estratégica
                </h2>
                <p className="text-deep-navy/70 mb-8">
                  Completa el formulario y nos pondremos en contacto contigo para agendar 
                  una sesión gratuita donde evaluaremos tu situación y te orientaremos 
                  hacia el camino ideal para ti.
                </p>

                <form className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="nombre" className="text-deep-navy">
                        Nombre completo *
                      </Label>
                      <Input
                        id="nombre"
                        placeholder="Tu nombre"
                        className="bg-white border-deep-navy/10 focus:border-royal-purple rounded-xl py-6"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-deep-navy">
                        Email *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="tu@email.com"
                        className="bg-white border-deep-navy/10 focus:border-royal-purple rounded-xl py-6"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="telefono" className="text-deep-navy">
                      Teléfono / WhatsApp
                    </Label>
                    <Input
                      id="telefono"
                      placeholder="+57 300 000 0000"
                      className="bg-white border-deep-navy/10 focus:border-royal-purple rounded-xl py-6"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="situacion" className="text-deep-navy">
                      ¿Cuál es tu situación profesional actual? *
                    </Label>
                    <Select>
                      <SelectTrigger className="bg-white border-deep-navy/10 focus:border-royal-purple rounded-xl py-6">
                        <SelectValue placeholder="Selecciona una opción" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="empleada">Empleada buscando independencia</SelectItem>
                        <SelectItem value="transicion">En transición de carrera</SelectItem>
                        <SelectItem value="emprendiendo">Ya emprendiendo pero sin claridad</SelectItem>
                        <SelectItem value="negocio">Tengo negocio y quiero escalarlo</SelectItem>
                        <SelectItem value="otra">Otra situación</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="interes" className="text-deep-navy">
                      ¿Qué te interesa de NEXA? *
                    </Label>
                    <Select>
                      <SelectTrigger className="bg-white border-deep-navy/10 focus:border-royal-purple rounded-xl py-6">
                        <SelectValue placeholder="Selecciona una opción" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="programa">Conocer el programa NEXA</SelectItem>
                        <SelectItem value="sesion">Sesión de claridad individual</SelectItem>
                        <SelectItem value="corporativo">Servicios corporativos</SelectItem>
                        <SelectItem value="informacion">Solo quiero información</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mensaje" className="text-deep-navy">
                      Cuéntanos más sobre ti y tus objetivos
                    </Label>
                    <Textarea
                      id="mensaje"
                      placeholder="¿Qué te gustaría lograr? ¿Cuáles son tus principales desafíos?"
                      rows={4}
                      className="bg-white border-deep-navy/10 focus:border-royal-purple rounded-xl resize-none"
                    />
                  </div>

                  <div className="flex items-start gap-3">
                    <Checkbox id="privacidad" className="mt-1" />
                    <Label htmlFor="privacidad" className="text-deep-navy/70 text-sm leading-relaxed">
                      Acepto la{" "}
                      <Link href="/politica-privacidad" className="text-royal-purple hover:underline">
                        política de privacidad
                      </Link>{" "}
                      y el{" "}
                      <Link href="/tratamiento-datos" className="text-royal-purple hover:underline">
                        tratamiento de datos personales
                      </Link>{" "}
                      según la Ley 1581 de 2012.
                    </Label>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-royal-purple to-magenta-glow hover:opacity-90 text-white rounded-full py-6 btn-premium"
                  >
                    Agendar Cita Estratégica
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </form>
              </div>

              {/* Contact Info */}
              <div>
                <div className="bg-deep-navy rounded-3xl p-8 md:p-10 relative overflow-hidden mb-8">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-royal-purple/20 rounded-full blur-2xl" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-magenta-glow/10 rounded-full blur-2xl" />
                  
                  <div className="relative z-10">
                    <h3 className="font-serif text-2xl text-soft-champagne mb-6">
                      Otras formas de contacto
                    </h3>
                    
                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-royal-purple/20 flex items-center justify-center flex-shrink-0">
                          <Mail className="w-5 h-5 text-sunset-gold" />
                        </div>
                        <div>
                          <p className="text-soft-champagne font-medium mb-1">Email</p>
                          <a href="mailto:hola@nexabusinesslab.com" className="text-soft-champagne/70 hover:text-sunset-gold transition-colors">
                            hola@nexabusinesslab.com
                          </a>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-royal-purple/20 flex items-center justify-center flex-shrink-0">
                          <Calendar className="w-5 h-5 text-sunset-gold" />
                        </div>
                        <div>
                          <p className="text-soft-champagne font-medium mb-1">Horario de atención</p>
                          <p className="text-soft-champagne/70">
                            Lunes a Viernes<br />
                            9:00 AM - 6:00 PM (COL)
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="bg-white rounded-3xl p-8 md:p-10 border border-deep-navy/5">
                  <h3 className="font-serif text-xl text-deep-navy mb-6">
                    Síguenos en redes sociales
                  </h3>
                  <p className="text-deep-navy/70 mb-6">
                    Contenido diario sobre reinvención profesional, mindset empresarial 
                    y estrategias de negocios para mujeres.
                  </p>
                  
                  <div className="flex gap-4">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-full bg-deep-navy flex items-center justify-center text-soft-champagne hover:bg-royal-purple transition-colors"
                        aria-label={social.label}
                      >
                        <social.icon size={20} />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Quick Action */}
                <div className="mt-8 bg-gradient-to-br from-soft-champagne to-white rounded-3xl p-8 border border-deep-navy/5">
                  <h3 className="font-serif text-xl text-deep-navy mb-4">
                    ¿Prefieres ir directo al grano?
                  </h3>
                  <p className="text-deep-navy/70 mb-6">
                    Si ya estás lista para transformar tu vida profesional, 
                    aplica directamente al programa NEXA.
                  </p>
                  <Button
                    className="w-full bg-deep-navy hover:bg-deep-navy/90 text-soft-champagne rounded-full"
                    asChild
                  >
                    <Link href="/aplicar">
                      Aplicar a NEXA
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-2xl md:text-3xl text-deep-navy mb-6">
              ¿Tienes más preguntas?
            </h2>
            <p className="text-deep-navy/70 mb-8">
              Visita nuestra sección de preguntas frecuentes para encontrar 
              respuestas a las dudas más comunes sobre NEXA.
            </p>
            <Button
              variant="outline"
              className="border-deep-navy/20 text-deep-navy hover:bg-deep-navy hover:text-soft-champagne rounded-full px-8"
              asChild
            >
              <Link href="/#faq">
                Ver Preguntas Frecuentes
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
