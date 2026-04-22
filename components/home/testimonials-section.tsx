"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    name: "Carolina Méndez",
    role: "Ex-Directora de Marketing",
    company: "Ahora Consultora de Marca Personal",
    quote: "Después de 15 años en corporativo, sentía que mi carrera había perdido sentido. NEXA me ayudó a redescubrir mi pasión y convertirla en un negocio que hoy genera tres veces lo que ganaba como empleada.",
    transformation: "De empleada frustrada a empresaria exitosa",
    image: "/testimonials/carolina.jpg"
  },
  {
    name: "Valentina Rojas",
    role: "Ex-Gerente Financiera",
    company: "Ahora Coach de Finanzas para Mujeres",
    quote: "Tenía miedo de salir de mi zona de confort. El proceso de transformación interna de NEXA fue fundamental para superar mis creencias limitantes sobre el dinero y el éxito.",
    transformation: "De insegura a líder de su industria",
    image: "/testimonials/valentina.jpg"
  },
  {
    name: "Mariana Torres",
    role: "Ex-Abogada Corporativa",
    company: "Ahora Mentora de Emprendedoras",
    quote: "NEXA no es un curso más. Es un proceso de transformación completo que trabaja tu mente, tu estrategia y tu espíritu. Hoy tengo la libertad que siempre soñé.",
    transformation: "De agotada a libre y próspera",
    image: "/testimonials/mariana.jpg"
  },
  {
    name: "Isabella Vargas",
    role: "Ex-Directora de Recursos Humanos",
    company: "Ahora Consultora de Cultura Organizacional",
    quote: "El acompañamiento de NEXA fue fundamental. No solo aprendí a crear mi oferta, sino que sanó heridas profundas que me impedían brillar y cobrar lo que merezco.",
    transformation: "De invisible a referente en su área",
    image: "/testimonials/isabella.jpg"
  }
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-24 md:py-32 bg-deep-navy relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-royal-purple/10 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-magenta-glow/10 rounded-full blur-3xl -translate-y-1/2" />
      
      {/* Section Divider */}
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-sunset-gold text-sm uppercase tracking-widest mb-4">
              Historias de Transformación
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-soft-champagne leading-tight mb-6">
              <span className="text-balance">Mujeres que rediseñaron</span>
              <span className="block mt-2 text-gradient-gold">su vida profesional</span>
            </h2>
          </div>

          {/* Testimonial Card */}
          <div className="relative">
            <div className="bg-gradient-to-br from-soft-champagne/10 to-soft-champagne/5 rounded-3xl p-8 md:p-12 border border-soft-champagne/10">
              {/* Quote Icon */}
              <div className="absolute -top-6 left-8 md:left-12">
                <div className="w-12 h-12 rounded-full bg-royal-purple flex items-center justify-center">
                  <Quote size={20} className="text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="pt-4">
                {/* Quote */}
                <blockquote className="text-soft-champagne/90 text-lg md:text-xl leading-relaxed mb-8 italic">
                  "{testimonials[currentIndex].quote}"
                </blockquote>

                {/* Transformation Badge */}
                <div className="inline-block bg-magenta-glow/20 text-magenta-glow text-sm px-4 py-2 rounded-full mb-6">
                  {testimonials[currentIndex].transformation}
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-royal-purple to-magenta-glow flex items-center justify-center text-white font-serif text-xl">
                    {testimonials[currentIndex].name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="font-serif text-lg text-soft-champagne">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-soft-champagne/60 text-sm">
                      {testimonials[currentIndex].role}
                    </p>
                    <p className="text-sunset-gold text-sm">
                      {testimonials[currentIndex].company}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={prevTestimonial}
                className="rounded-full border-soft-champagne/20 text-soft-champagne hover:bg-soft-champagne/10"
              >
                <ChevronLeft size={20} />
              </Button>
              
              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentIndex 
                        ? 'bg-royal-purple w-8' 
                        : 'bg-soft-champagne/30 hover:bg-soft-champagne/50'
                    }`}
                    aria-label={`Ver testimonio ${index + 1}`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={nextTestimonial}
                className="rounded-full border-soft-champagne/20 text-soft-champagne hover:bg-soft-champagne/10"
              >
                <ChevronRight size={20} />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  )
}
