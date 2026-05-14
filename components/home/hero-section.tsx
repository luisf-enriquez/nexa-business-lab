"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-deep-navy overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-deep-navy via-deep-navy to-royal-purple/30" />
        
        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-royal-purple/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-magenta-glow/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sunset-gold/5 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-32 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-royal-purple/20 border border-royal-purple/30 rounded-full px-5 py-2 mb-8">
          <Sparkles className="w-4 h-4 text-sunset-gold" />
          <span className="text-soft-champagne/90 text-sm">Transformación Profesional Premium</span>
        </div>

        {/* Main Headline */}
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-soft-champagne leading-tight mb-6 max-w-5xl mx-auto text-balance">
          El laboratorio donde mujeres rediseñan su vida profesional{" "}
          <span className="text-gradient-gold">y crean su independencia financiera</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-soft-champagne/80 max-w-3xl mx-auto mb-10 leading-relaxed text-pretty">
          Un proceso estratégico para mujeres que saben que están hechas para más y desean convertir su talento en un negocio rentable alineado con su propósito.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            asChild
            size="lg"
            className="bg-gradient-to-r from-royal-purple to-magenta-glow hover:opacity-90 text-white font-medium text-lg px-8 py-6 btn-premium pulse-glow"
          >
            <Link href="/contacto">
              Aplicar a NEXA
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="bg-transparent border-sunset-gold text-sunset-gold hover:bg-sunset-gold hover:text-deep-navy font-medium text-lg px-8 py-6"
          >
            <a href="https://calendly.com/nexabussinesslab/30min" target="_blank" rel="noopener noreferrer">
              Agenda tu Cita Estratégica
            </a>
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
          <div className="text-center">
            <p className="font-serif text-3xl text-sunset-gold">+200</p>
            <p className="text-soft-champagne/60 text-sm">Mujeres Transformadas</p>
          </div>
          <div className="hidden md:block w-px h-12 bg-soft-champagne/20" />
          <div className="text-center">
            <p className="font-serif text-3xl text-sunset-gold">95%</p>
            <p className="text-soft-champagne/60 text-sm">Tasa de Satisfacción</p>
          </div>
          <div className="hidden md:block w-px h-12 bg-soft-champagne/20" />
          <div className="text-center">
            <p className="font-serif text-3xl text-sunset-gold">3</p>
            <p className="text-soft-champagne/60 text-sm">Niveles de Transformación</p>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}
