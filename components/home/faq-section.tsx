"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "¿Este programa es para mí?",
    answer: "NEXA está diseñado para mujeres profesionales que han construido una carrera exitosa pero sienten que ya no resuena con quienes son. Si deseas reinventarte profesionalmente, construir algo propio y crear independencia financiera alineada con tu propósito, este programa es para ti. No necesitas tener experiencia previa en emprendimiento."
  },
  {
    question: "¿Necesito tener un negocio para aplicar?",
    answer: "No. De hecho, muchas de nuestras participantes llegan sin una idea clara de negocio. Parte del proceso de NEXA es ayudarte a descubrir tu propuesta única de valor y construir una oferta rentable desde tu experiencia y talentos. Si ya tienes un negocio, te ayudaremos a llevarlo al siguiente nivel."
  },
  {
    question: "¿Cuánto dura el programa?",
    answer: "El programa tiene una duración de 6 meses de acompañamiento intensivo. Sin embargo, mantendrás acceso a los materiales y a la comunidad NEXA de por vida. La transformación real toma tiempo, y nuestro compromiso es acompañarte en cada paso del camino."
  },
  {
    question: "¿Necesito experiencia en ventas o marketing?",
    answer: "No es necesario. Te enseñamos todo lo que necesitas saber sobre marketing digital, ventas consultivas y estrategia de negocio. Nuestro enfoque es práctico y adaptado a mujeres profesionales que están iniciando su camino empresarial. Aprenderás a vender con autenticidad, sin tácticas agresivas."
  },
  {
    question: "¿Qué diferencia a NEXA de otros programas?",
    answer: "NEXA integra tres dimensiones que rara vez se trabajan juntas: transformación interna (mindset, creencias, identidad), estrategia de negocio (oferta, marketing, ventas) y desarrollo espiritual (propósito, alineación, liderazgo). No somos una academia de cursos online. Somos un laboratorio de reinvención profesional premium."
  },
  {
    question: "¿Cuál es la inversión del programa?",
    answer: "La inversión varía según el nivel que elijas (NEXA LAB, NEXA PRO o NEXA ELITE). Te invitamos a agendar una cita estratégica gratuita donde evaluaremos tu situación actual, tus objetivos, y te presentaremos la opción más adecuada para ti. La inversión en ti misma es la más rentable que puedes hacer."
  },
  {
    question: "¿Hay facilidades de pago?",
    answer: "Sí. Ofrecemos opciones de pago flexibles para que puedas acceder al programa. Durante tu cita estratégica, discutiremos las opciones disponibles y encontraremos un plan que se adapte a tu situación financiera actual."
  },
  {
    question: "¿Qué resultados puedo esperar?",
    answer: "Nuestras participantes típicamente logran: claridad total sobre su propósito profesional, una oferta high ticket lista para vender, estrategias de marketing y ventas implementadas, y las primeras ventas de su negocio dentro del programa. Muchas triplican sus ingresos en el primer año después de NEXA."
  }
]

export function FAQSection() {
  return (
    <section className="py-24 md:py-32 bg-soft-champagne relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-royal-purple/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-magenta-glow/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-royal-purple text-sm uppercase tracking-widest mb-4">
              Preguntas Frecuentes
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-deep-navy leading-tight mb-6">
              <span className="text-balance">Resolvemos tus dudas</span>
            </h2>
            <p className="text-deep-navy/70 text-lg">
              Encuentra respuestas a las preguntas más comunes sobre NEXA Business Lab.
            </p>
          </div>

          {/* FAQ Accordion */}
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white rounded-2xl border border-deep-navy/5 px-6 shadow-sm data-[state=open]:shadow-md transition-shadow"
              >
                <AccordionTrigger className="text-left font-serif text-lg text-deep-navy hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-deep-navy/70 leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Additional CTA */}
          <div className="text-center mt-12">
            <p className="text-deep-navy/60 mb-4">
              ¿Tienes más preguntas?
            </p>
            <a 
              href="/contacto" 
              className="text-royal-purple hover:text-magenta-glow font-medium underline-animation inline-block transition-colors"
            >
              Contáctanos directamente
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
