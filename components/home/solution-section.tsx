"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Check, ArrowRight } from "lucide-react"

const benefits = [
  "Redescubrir tu identidad profesional auténtica",
  "Transformar tu experiencia en una oferta rentable",
  "Desarrollar habilidades empresariales estratégicas",
  "Construir un negocio alineado con tu propósito",
  "Crear verdadera independencia financiera",
]

export function SolutionSection() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <p className="text-royal-purple font-medium text-sm uppercase tracking-wider mb-4">
              Una Nueva Posibilidad
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-deep-navy mb-6 text-balance">
              Existe una forma diferente de{" "}
              <span className="text-gradient">rediseñar tu vida profesional</span>
            </h2>
            <p className="text-deep-navy/70 text-lg leading-relaxed mb-8">
              NEXA Business Lab es un espacio donde estrategia, identidad y propósito se integran 
              para ayudarte a construir un negocio extraordinario. No es un curso más. 
              Es un proceso de transformación integral diseñado para mujeres que saben que están hechas para más.
            </p>

            <ul className="space-y-4 mb-10">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-royal-purple to-magenta-glow flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-deep-navy/80">{benefit}</span>
                </li>
              ))}
            </ul>

            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-royal-purple to-magenta-glow hover:opacity-90 text-white font-medium btn-premium"
            >
              <Link href="/quienes-somos">
                Conoce Nuestra Historia
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>

          {/* Right Visual */}
          <div className="relative">
            <div className="bg-gradient-to-br from-soft-champagne to-white rounded-3xl p-10 relative overflow-hidden">
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-royal-purple/10 rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-magenta-glow/10 rounded-full blur-2xl" />
              
              <div className="relative z-10 space-y-6">
                <div className="text-center mb-8">
                  <h3 className="font-serif text-2xl text-deep-navy mb-2">
                    El Método NEXA
                  </h3>
                  <p className="text-deep-navy/60 text-sm">
                    Tres dimensiones de transformación integral
                  </p>
                </div>

                {/* Three Pillars */}
                <div className="space-y-4">
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-royal-purple/10">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-royal-purple to-royal-purple/80 flex items-center justify-center text-white font-serif text-lg">
                        1
                      </div>
                      <div>
                        <h4 className="font-serif text-lg text-deep-navy">Identidad</h4>
                        <p className="text-deep-navy/60 text-sm">Reconecta con tu esencia y propósito</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-6 shadow-sm border border-magenta-glow/10">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-magenta-glow to-magenta-glow/80 flex items-center justify-center text-white font-serif text-lg">
                        2
                      </div>
                      <div>
                        <h4 className="font-serif text-lg text-deep-navy">Negocio</h4>
                        <p className="text-deep-navy/60 text-sm">Construye una oferta rentable y escalable</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-6 shadow-sm border border-sunset-gold/30">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sunset-gold to-sunset-gold/80 flex items-center justify-center text-deep-navy font-serif text-lg">
                        3
                      </div>
                      <div>
                        <h4 className="font-serif text-lg text-deep-navy">Expansión</h4>
                        <p className="text-deep-navy/60 text-sm">Escala tu impacto e independencia</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
