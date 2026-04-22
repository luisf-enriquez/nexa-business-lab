"use client"

import { AlertCircle, Heart, Compass, Sparkles } from "lucide-react"

const problems = [
  {
    icon: AlertCircle,
    title: "Has construido una carrera exitosa",
    description: "Pero ya no se siente alineada con quien realmente eres. Cada día te preguntas si esto es todo lo que hay.",
  },
  {
    icon: Heart,
    title: "Tu talento no está siendo valorado",
    description: "Sabes que tienes mucho que ofrecer, pero sientes que nadie ve tu verdadero potencial ni lo que puedes lograr.",
  },
  {
    icon: Compass,
    title: "Deseas libertad profesional",
    description: "Sueñas con tener control de tu tiempo, tus decisiones y tu futuro. Quieres construir algo propio.",
  },
  {
    icon: Sparkles,
    title: "Buscas algo con propósito",
    description: "No solo quieres ganar dinero, quieres que tu trabajo tenga significado y deje una huella en el mundo.",
  },
]

export function ProblemSection() {
  return (
    <section className="py-24 bg-soft-champagne">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-royal-purple font-medium text-sm uppercase tracking-wider mb-4">
            ¿Te identificas?
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-deep-navy mb-6 text-balance">
            Eres una mujer talentosa que siente que{" "}
            <span className="text-gradient">merece más</span>
          </h2>
          <p className="text-deep-navy/70 text-lg leading-relaxed">
            Has invertido años construyendo una carrera, desarrollando habilidades y demostrando tu valor. 
            Pero algo en tu interior sabe que estás hecha para algo diferente.
          </p>
        </div>

        {/* Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-sm border border-deep-navy/5 card-hover"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-royal-purple/10 to-magenta-glow/10 flex items-center justify-center mb-6">
                <problem.icon className="w-7 h-7 text-royal-purple" />
              </div>
              <h3 className="font-serif text-xl text-deep-navy mb-3">
                {problem.title}
              </h3>
              <p className="text-deep-navy/70 leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>

        {/* Empathy Statement */}
        <div className="mt-16 text-center max-w-3xl mx-auto">
          <div className="bg-deep-navy rounded-2xl p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-royal-purple/20 rounded-full blur-3xl" />
            <div className="relative z-10">
              <p className="text-soft-champagne text-lg md:text-xl leading-relaxed italic">
                &ldquo;No estás sola. Miles de mujeres talentosas pasan años sintiéndose invisibles, 
                poco valoradas o atrapadas en carreras que ya no representan quienes son. 
                Pero existe otra forma de construir tu vida profesional.&rdquo;
              </p>
              <div className="mt-6 w-16 h-0.5 bg-gradient-to-r from-royal-purple to-magenta-glow mx-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
