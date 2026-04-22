"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, ArrowLeft, CheckCircle, Sparkles } from "lucide-react"
import Link from "next/link"

const questions = [
  {
    id: 1,
    category: "Claridad Profesional",
    question: "¿Qué tan claro tienes lo que quieres lograr profesionalmente en los próximos 3 años?",
    options: [
      { value: 1, label: "No tengo idea, me siento perdida" },
      { value: 2, label: "Tengo algunas ideas pero no están claras" },
      { value: 3, label: "Tengo una idea general pero sin plan concreto" },
      { value: 4, label: "Tengo bastante claridad pero me falta definir detalles" },
      { value: 5, label: "Tengo total claridad y un plan definido" }
    ]
  },
  {
    id: 2,
    category: "Alineación con tu Carrera",
    question: "¿Qué tan alineada te sientes con tu trabajo o carrera actual?",
    options: [
      { value: 1, label: "Completamente desalineada, no me representa" },
      { value: 2, label: "Poco alineada, hay muchas cosas que no me gustan" },
      { value: 3, label: "Parcialmente alineada, algunas cosas me gustan" },
      { value: 4, label: "Bastante alineada, pero podría mejorar" },
      { value: 5, label: "Totalmente alineada, amo lo que hago" }
    ]
  },
  {
    id: 3,
    category: "Valoración del Talento",
    question: "¿Sientes que tu talento y experiencia están siendo valorados adecuadamente?",
    options: [
      { value: 1, label: "No, me siento completamente subvalorada" },
      { value: 2, label: "Poco valorada, merezco mucho más" },
      { value: 3, label: "Parcialmente valorada" },
      { value: 4, label: "Bastante valorada, pero podría mejorar" },
      { value: 5, label: "Completamente valorada y reconocida" }
    ]
  },
  {
    id: 4,
    category: "Deseo de Emprender",
    question: "¿Qué tan fuerte es tu deseo de construir algo propio?",
    options: [
      { value: 1, label: "No me interesa emprender" },
      { value: 2, label: "Me da curiosidad pero me da mucho miedo" },
      { value: 3, label: "Me interesa pero no sé cómo empezar" },
      { value: 4, label: "Quiero emprender y estoy buscando cómo hacerlo" },
      { value: 5, label: "Estoy decidida a emprender, es mi prioridad" }
    ]
  },
  {
    id: 5,
    category: "Frustración Actual",
    question: "¿Qué nivel de frustración sientes con tu situación profesional actual?",
    options: [
      { value: 5, label: "Muy alta, siento que no puedo más" },
      { value: 4, label: "Alta, me genera mucho malestar" },
      { value: 3, label: "Moderada, hay días buenos y malos" },
      { value: 2, label: "Baja, estoy relativamente bien" },
      { value: 1, label: "Nula, estoy satisfecha" }
    ]
  },
  {
    id: 6,
    category: "Independencia Financiera",
    question: "¿Qué tan importante es para ti lograr independencia financiera a través de tu propio negocio?",
    options: [
      { value: 1, label: "No es importante para mí" },
      { value: 2, label: "Sería un bonus pero no es prioridad" },
      { value: 3, label: "Es importante pero no urgente" },
      { value: 4, label: "Es muy importante, lo deseo activamente" },
      { value: 5, label: "Es mi máxima prioridad" }
    ]
  },
  {
    id: 7,
    category: "Conocimiento de Fortalezas",
    question: "¿Qué tan bien conoces tus talentos únicos y cómo monetizarlos?",
    options: [
      { value: 1, label: "No sé cuáles son mis talentos" },
      { value: 2, label: "Tengo una idea vaga de mis talentos" },
      { value: 3, label: "Conozco mis talentos pero no sé cómo monetizarlos" },
      { value: 4, label: "Conozco mis talentos y tengo ideas de cómo monetizarlos" },
      { value: 5, label: "Conozco perfectamente mis talentos y cómo monetizarlos" }
    ]
  },
  {
    id: 8,
    category: "Disposición al Cambio",
    question: "¿Qué tan lista te sientes para invertir tiempo, energía y recursos en tu transformación?",
    options: [
      { value: 1, label: "No estoy lista, no es el momento" },
      { value: 2, label: "Tengo dudas, no sé si es el momento" },
      { value: 3, label: "Estoy considerándolo seriamente" },
      { value: 4, label: "Estoy lista pero necesito guía" },
      { value: 5, label: "Estoy completamente lista y comprometida" }
    ]
  }
]

type ResultLevel = "exploradora" | "despertar" | "preparada" | "lista"

const results: Record<ResultLevel, { title: string; description: string; recommendation: string; color: string }> = {
  exploradora: {
    title: "Exploradora",
    description: "Estás en una fase de exploración y descubrimiento. Sientes que algo no está alineado pero aún no tienes claridad total sobre qué quieres. Este es un momento perfecto para empezar a conocerte mejor.",
    recommendation: "Te recomendamos empezar con nuestro contenido gratuito en el blog y redes sociales. Cuando sientas más claridad, agenda una cita estratégica para explorar opciones.",
    color: "sunset-gold"
  },
  despertar: {
    title: "En Despertar",
    description: "Estás despertando a la posibilidad de reinventarte. Sabes que quieres algo diferente pero aún tienes dudas y miedos. Es normal. El primer paso es el más difícil.",
    recommendation: "Una cita estratégica gratuita te ayudará a ganar claridad. Te escucharemos y te orientaremos sobre los pasos a seguir según tu situación específica.",
    color: "royal-purple"
  },
  preparada: {
    title: "Preparada para el Cambio",
    description: "Tienes claridad sobre lo que quieres y estás buscando activamente cómo lograrlo. Solo necesitas el vehículo correcto y el acompañamiento adecuado para dar el salto.",
    recommendation: "NEXA LAB o NEXA PRO podrían ser ideales para ti. Agenda tu cita estratégica para que evaluemos juntas cuál es el mejor camino para tu situación.",
    color: "magenta-glow"
  },
  lista: {
    title: "Lista para Transformarte",
    description: "Estás completamente lista para tu transformación. Tienes claridad, determinación y disposición. Solo necesitas el sistema probado y el acompañamiento para acelerar tus resultados.",
    recommendation: "NEXA PRO o NEXA ELITE son perfectos para ti. Agenda tu cita estratégica ahora para comenzar tu transformación cuanto antes.",
    color: "royal-purple"
  }
}

export function DiagnosticTest() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [showResults, setShowResults] = useState(false)

  const handleAnswer = (questionId: number, value: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }))
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
    } else {
      setShowResults(true)
    }
  }

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1)
    }
  }

  const calculateResult = (): ResultLevel => {
    const totalScore = Object.values(answers).reduce((sum, val) => sum + val, 0)
    const maxScore = questions.length * 5
    const percentage = (totalScore / maxScore) * 100

    if (percentage < 35) return "exploradora"
    if (percentage < 55) return "despertar"
    if (percentage < 75) return "preparada"
    return "lista"
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100
  const currentQ = questions[currentQuestion]
  const canProceed = answers[currentQ.id] !== undefined

  if (showResults) {
    const resultLevel = calculateResult()
    const result = results[resultLevel]
    
    return (
      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-deep-navy/5">
        <div className="text-center">
          {/* Result Badge */}
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 ${
            result.color === 'royal-purple' ? 'bg-royal-purple/10 text-royal-purple' :
            result.color === 'magenta-glow' ? 'bg-magenta-glow/10 text-magenta-glow' :
            'bg-sunset-gold/20 text-sunset-gold'
          }`}>
            <Sparkles size={16} />
            <span className="text-sm font-medium">Tu Resultado</span>
          </div>

          {/* Result Title */}
          <h2 className="font-serif text-3xl md:text-4xl text-deep-navy mb-4">
            {result.title}
          </h2>

          {/* Result Description */}
          <p className="text-deep-navy/70 text-lg leading-relaxed mb-8 max-w-xl mx-auto">
            {result.description}
          </p>

          {/* Recommendation Box */}
          <div className="bg-soft-champagne rounded-2xl p-6 mb-8">
            <h3 className="font-medium text-deep-navy mb-3">Nuestra Recomendación</h3>
            <p className="text-deep-navy/70 leading-relaxed">
              {result.recommendation}
            </p>
          </div>

          {/* Score Breakdown */}
          <div className="grid grid-cols-4 gap-4 mb-10">
            {Object.entries({
              "Claridad": answers[1] || 0,
              "Alineación": answers[2] || 0,
              "Deseo": answers[4] || 0,
              "Disposición": answers[8] || 0
            }).map(([label, value]) => (
              <div key={label} className="text-center">
                <div className={`text-2xl font-serif mb-1 ${
                  value >= 4 ? 'text-royal-purple' : value >= 3 ? 'text-sunset-gold' : 'text-deep-navy/40'
                }`}>
                  {value}/5
                </div>
                <p className="text-deep-navy/50 text-xs">{label}</p>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-royal-purple hover:bg-royal-purple/90 text-white rounded-full px-8"
              asChild
            >
              <Link href="/contacto" className="flex items-center gap-2">
                Agendar Cita Estratégica
                <ArrowRight size={18} />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-deep-navy/20 text-deep-navy hover:bg-deep-navy/5 rounded-full px-8"
              asChild
            >
              <Link href="/academia">
                Conocer los Programas
              </Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-deep-navy/5">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-deep-navy/50 text-sm">
            Pregunta {currentQuestion + 1} de {questions.length}
          </span>
          <span className="text-deep-navy/50 text-sm">
            {Math.round(progress)}% completado
          </span>
        </div>
        <div className="h-2 bg-deep-navy/10 rounded-full overflow-hidden">
          <div 
            className="h-full bg-royal-purple rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Category Badge */}
      <div className="inline-block px-3 py-1 bg-royal-purple/10 text-royal-purple text-xs rounded-full mb-4">
        {currentQ.category}
      </div>

      {/* Question */}
      <h2 className="font-serif text-2xl md:text-3xl text-deep-navy mb-8">
        {currentQ.question}
      </h2>

      {/* Options */}
      <div className="space-y-3 mb-10">
        {currentQ.options.map((option) => (
          <button
            key={option.value}
            onClick={() => handleAnswer(currentQ.id, option.value)}
            className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
              answers[currentQ.id] === option.value
                ? 'border-royal-purple bg-royal-purple/5'
                : 'border-deep-navy/10 hover:border-royal-purple/30'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                answers[currentQ.id] === option.value
                  ? 'border-royal-purple bg-royal-purple'
                  : 'border-deep-navy/20'
              }`}>
                {answers[currentQ.id] === option.value && (
                  <CheckCircle size={12} className="text-white" />
                )}
              </div>
              <span className={answers[currentQ.id] === option.value ? 'text-deep-navy' : 'text-deep-navy/70'}>
                {option.label}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          onClick={prevQuestion}
          disabled={currentQuestion === 0}
          className="text-deep-navy/60 hover:text-deep-navy"
        >
          <ArrowLeft size={18} className="mr-2" />
          Anterior
        </Button>

        <Button
          onClick={nextQuestion}
          disabled={!canProceed}
          className="bg-royal-purple hover:bg-royal-purple/90 text-white rounded-full px-8"
        >
          {currentQuestion === questions.length - 1 ? 'Ver Resultados' : 'Siguiente'}
          <ArrowRight size={18} className="ml-2" />
        </Button>
      </div>
    </div>
  )
}
