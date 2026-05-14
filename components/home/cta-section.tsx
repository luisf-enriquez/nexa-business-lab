"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, Sparkles } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-24 md:py-32 bg-deep-navy relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-royal-purple/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-magenta-glow/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sunset-gold/10 rounded-full blur-3xl" />
      </div>

      {/* Section Divider */}
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-sunset-gold/30 bg-sunset-gold/10 mb-8">
            <Sparkles size={14} className="text-sunset-gold" />
            <span className="text-sunset-gold text-sm tracking-wide">
              Tu transformación comienza hoy
            </span>
          </div>

          {/* Heading */}
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-soft-champagne leading-tight mb-6">
            <span className="text-balance">¿Lista para rediseñar</span>
            <span className="block mt-2 text-gradient-gold">tu vida profesional?</span>
          </h2>

          {/* Description */}
          <p className="text-soft-champagne/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            El primer paso hacia tu transformación es una conversación. 
            Agenda tu cita estratégica gratuita y descubre cómo NEXA puede 
            ayudarte a convertir tu talento en un negocio extraordinario.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button
              size="lg"
              className="bg-royal-purple hover:bg-royal-purple/90 text-white rounded-full px-8 py-6 text-base btn-premium pulse-glow"
              asChild
            >
              <Link href="/contacto" className="flex items-center gap-2">
                Aplicar a NEXA
                <ArrowRight size={18} />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent border-soft-champagne/30 text-soft-champagne hover:bg-soft-champagne/10 hover:text-soft-champagne hover:border-soft-champagne/50 rounded-full px-8 py-6 text-base"
              asChild
            >
              <a href="https://calendly.com/nexabussinesslab/30min" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <Calendar size={18} />
                Agenda tu Cita Estratégica
              </a>
            </Button>
          </div>

          {/* Trust Statement */}
          <p className="text-soft-champagne/50 text-sm">
            Sin compromiso. Sin presión. Solo una conversación honesta sobre tu futuro profesional.
          </p>

          {/* Decorative Elements */}
          <div className="mt-16 flex items-center justify-center gap-8">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-soft-champagne/20" />
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-royal-purple" />
              <span className="w-2 h-2 rounded-full bg-magenta-glow" />
              <span className="w-2 h-2 rounded-full bg-sunset-gold" />
            </div>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-soft-champagne/20" />
          </div>
        </div>
      </div>
    </section>
  )
}
