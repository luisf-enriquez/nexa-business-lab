"use client"

import { useState } from "react"
import { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import { ArrowRight, ArrowLeft, CheckCircle2, Sparkles, Target, Compass, Rocket } from "lucide-react"

const questions = [
  {
    id: 1,
    question: "¿Cómo te sientes actualmente con tu situación profesional?",
    options: [
      { text: "Completamente insatisfecha, sé que necesito un cambio radical", score: 4 },
      { text: "Algo inquieta, siento que hay más para mí", score: 3 },
      { text: "Estable pero sin pasión, voy en piloto automático", score: 2 },
      { text: "Satisfecha en general, solo busco optimizar algunas áreas", score: 1 }
    ]
  },
  {
    id: 2,
    question: "¿Cuál es tu mayor desafío en este momento?",
    options: [
      { text: "No sé cuál es mi propósito o qué quiero realmente", score: 4, category: "clarity" },
      { text: "Sé lo que quiero pero no sé cómo lograrlo", score: 3, category: "strategy" },
      { text: "Tengo un negocio pero no logro escalarlo", score: 2, category: "growth" },
      { text: "Me falta confianza para dar el siguiente paso", score: 3, category: "mindset" }
    ]
  },
  {
    id: 3,
    question: "¿Qué tan clara tienes tu marca personal?",
    options: [
      { text: "No tengo marca personal definida", score: 4 },
      { text: "Tengo algunas ideas pero nada concreto", score: 3 },
      { text: "La tengo definida pero no la comunico bien", score: 2 },
      { text: "Mi marca personal está clara y posicionada", score: 1 }
    ]
  },
  {
    id: 4,
    question: "¿Cómo es tu relación actual con las ventas?",
    options: [
      { text: "Me da miedo o incomodidad vender", score: 4 },
      { text: "Vendo pero no de manera consistente", score: 3 },
      { text: "Tengo clientes pero no los que realmente quiero", score: 2 },
      { text: "Tengo un sistema de ventas que funciona", score: 1 }
    ]
  },
  {
    id: 5,
    question: "¿Cuál es tu situación financiera profesional?",
    options: [
      { text: "Dependo completamente de un empleo", score: 4 },
      { text: "Tengo ingresos mixtos (empleo + algo propio)", score: 3 },
      { text: "Tengo mi propio negocio pero ingresos inestables", score: 2 },
      { text: "Genero ingresos estables de forma independiente", score: 1 }
    ]
  },
  {
    id: 6,
    question: "¿Qué tanto conoces a tu cliente ideal?",
    options: [
      { text: "No tengo claro quién es mi cliente ideal", score: 4 },
      { text: "Tengo una idea general pero no específica", score: 3 },
      { text: "Lo conozco pero no sé cómo llegar a él/ella", score: 2 },
      { text: "Conozco perfectamente a mi cliente y cómo atraerlo", score: 1 }
    ]
  },
  {
    id: 7,
    question: "¿Cómo describes tu nivel de confianza profesional?",
    options: [
      { text: "Lucho constantemente con el síndrome de la impostora", score: 4 },
      { text: "A veces dudo de mis capacidades", score: 3 },
      { text: "Confío en mí pero me cuesta comunicarlo", score: 2 },
      { text: "Tengo confianza sólida en mi expertise", score: 1 }
    ]
  },
  {
    id: 8,
    question: "¿Qué tan alineado está tu trabajo actual con tu propósito de vida?",
    options: [
      { text: "Cero alineación, trabajo solo por dinero", score: 4 },
      { text: "Algo alineado pero falta mucho", score: 3 },
      { text: "Bastante alineado pero podría mejorar", score: 2 },
      { text: "Completamente alineado, amo lo que hago", score: 1 }
    ]
  },
  {
    id: 9,
    question: "¿Cómo manejas tu presencia digital?",
    options: [
      { text: "No tengo presencia digital profesional", score: 4 },
      { text: "Tengo redes pero no las uso estratégicamente", score: 3 },
      { text: "Publico contenido pero sin resultados claros", score: 2 },
      { text: "Mi presencia digital me genera clientes", score: 1 }
    ]
  },
  {
    id: 10,
    question: "¿Qué tan lista te sientes para invertir en tu transformación?",
    options: [
      { text: "Lista y comprometida, es mi prioridad", score: 4 },
      { text: "Lista pero necesito el plan correcto", score: 3 },
      { text: "Interesada pero con algunas dudas", score: 2 },
      { text: "Solo estoy explorando opciones por ahora", score: 1 }
    ]
  }
]

type ResultProfile = {
  title: string
  subtitle: string
  description: string
  icon: typeof Sparkles
  color: string
  recommendations: string[]
  cta: string
}

const resultProfiles: Record<string, ResultProfile> = {
  explorer: {
    title: "La Exploradora",
    subtitle: "En búsqueda de tu camino",
    description: "Estás en una etapa de descubrimiento. Sabes que quieres algo diferente pero aún no tienes claridad sobre el qué o el cómo. Esta es una etapa poderosa si la aprovechas bien.",
    icon: Compass,
    color: "from-royal-purple to-magenta-glow",
    recommendations: [
      "Definir tu propósito y visión profesional",
      "Identificar tus talentos únicos y fortalezas",
      "Explorar diferentes modelos de negocio",
      "Trabajar en tu autoconocimiento profundo"
    ],
    cta: "El programa NEXA te ayudará a encontrar claridad y definir tu camino único."
  },
  architect: {
    title: "La Arquitecta",
    subtitle: "Lista para construir",
    description: "Tienes claridad sobre lo que quieres pero necesitas la estructura y estrategia para hacerlo realidad. Estás lista para pasar de la idea a la acción con un plan sólido.",
    icon: Target,
    color: "from-sunset-gold to-magenta-glow",
    recommendations: [
      "Diseñar tu oferta de servicios/productos",
      "Construir tu marca personal estratégica",
      "Crear tu sistema de captación de clientes",
      "Establecer procesos y estructura de negocio"
    ],
    cta: "NEXA te dará el framework completo para construir tu negocio con bases sólidas."
  },
  accelerator: {
    title: "La Aceleradora",
    subtitle: "Lista para escalar",
    description: "Ya tienes un negocio funcionando pero sientes que estás estancada. Necesitas estrategias de siguiente nivel para escalar y optimizar lo que ya construiste.",
    icon: Rocket,
    color: "from-magenta-glow to-royal-purple",
    recommendations: [
      "Optimizar tu oferta para mayor rentabilidad",
      "Sistematizar para liberar tu tiempo",
      "Posicionarte como autoridad en tu nicho",
      "Crear fuentes de ingreso escalables"
    ],
    cta: "NEXA te ayudará a romper el techo de cristal y llevar tu negocio al siguiente nivel."
  }
}

function getResultProfile(score: number): ResultProfile {
  if (score >= 30) return resultProfiles.explorer
  if (score >= 20) return resultProfiles.architect
  return resultProfiles.accelerator
}

export default function TestDiagnosticoPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [showResults, setShowResults] = useState(false)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)

  const progress = ((currentQuestion + 1) / questions.length) * 100

  const handleAnswer = (score: number, index: number) => {
    setSelectedOption(index)
  }

  const handleNext = () => {
    if (selectedOption === null) return
    
    const newAnswers = [...answers, questions[currentQuestion].options[selectedOption].score]
    setAnswers(newAnswers)
    setSelectedOption(null)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResults(true)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      setAnswers(answers.slice(0, -1))
      setSelectedOption(null)
    }
  }

  const handleRestart = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setShowResults(false)
    setSelectedOption(null)
  }

  const totalScore = answers.reduce((sum, score) => sum + score, 0)
  const result = getResultProfile(totalScore)

  if (showResults) {
    const ResultIcon = result.icon
    return (
      <main className="min-h-screen">
        <Navigation />
        
        <section className="pt-32 pb-24 bg-deep-navy relative overflow-hidden min-h-screen">
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-96 h-96 bg-royal-purple/20 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-80 h-80 bg-magenta-glow/15 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sunset-gold/5 rounded-full blur-3xl" />
          </div>
          
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-3xl mx-auto">
              {/* Result Header */}
              <div className="text-center mb-12">
                <div className={`w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br ${result.color} flex items-center justify-center`}>
                  <ResultIcon className="w-12 h-12 text-white" />
                </div>
                
                <p className="text-sunset-gold text-sm uppercase tracking-widest mb-3">
                  Tu perfil es
                </p>
                <h1 className="font-serif text-4xl md:text-5xl text-soft-champagne mb-3">
                  {result.title}
                </h1>
                <p className="text-xl text-soft-champagne/80">
                  {result.subtitle}
                </p>
              </div>

              {/* Result Card */}
              <div className="bg-white/5 backdrop-blur-sm border border-soft-champagne/10 rounded-3xl p-8 md:p-10 mb-8">
                <p className="text-soft-champagne/90 text-lg leading-relaxed mb-8">
                  {result.description}
                </p>
                
                <h3 className="font-serif text-xl text-soft-champagne mb-4">
                  Lo que necesitas trabajar:
                </h3>
                <ul className="space-y-3 mb-8">
                  {result.recommendations.map((rec, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-sunset-gold flex-shrink-0 mt-0.5" />
                      <span className="text-soft-champagne/80">{rec}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-6 border-t border-soft-champagne/10">
                  <p className="text-soft-champagne/70 italic mb-6">
                    {result.cta}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                      size="lg"
                      className="flex-1 bg-gradient-to-r from-royal-purple to-magenta-glow hover:opacity-90 text-white rounded-full btn-premium"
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
                      className="flex-1 bg-transparent border-soft-champagne/30 text-soft-champagne hover:bg-soft-champagne/10 hover:text-soft-champagne rounded-full"
                      asChild
                    >
                      <a href="https://calendly.com/nexabussinesslab/30min" target="_blank" rel="noopener noreferrer">
                        Agendar Cita Estratégica
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Restart */}
              <div className="text-center">
                <button
                  onClick={handleRestart}
                  className="text-soft-champagne/50 hover:text-soft-champagne transition-colors text-sm"
                >
                  Volver a hacer el test
                </button>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-24 bg-deep-navy relative overflow-hidden min-h-screen">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-royal-purple/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-magenta-glow/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-2xl mx-auto">
            {/* Header */}
            {currentQuestion === 0 && (
              <div className="text-center mb-12">
                <p className="text-sunset-gold text-sm uppercase tracking-widest mb-4">
                  Test Diagnóstico
                </p>
                <h1 className="font-serif text-3xl md:text-4xl text-soft-champagne mb-4 text-balance">
                  Descubre tu perfil de{" "}
                  <span className="text-gradient-gold">reinvención profesional</span>
                </h1>
                <p className="text-soft-champagne/70">
                  Responde 10 preguntas para conocer tu punto de partida y 
                  recibir recomendaciones personalizadas.
                </p>
              </div>
            )}

            {/* Progress */}
            <div className="mb-8">
              <div className="flex justify-between text-sm text-soft-champagne/60 mb-2">
                <span>Pregunta {currentQuestion + 1} de {questions.length}</span>
                <span>{Math.round(progress)}% completado</span>
              </div>
              <Progress value={progress} className="h-2 bg-soft-champagne/10" />
            </div>

            {/* Question Card */}
            <div className="bg-white/5 backdrop-blur-sm border border-soft-champagne/10 rounded-3xl p-8 md:p-10">
              <h2 className="font-serif text-xl md:text-2xl text-soft-champagne mb-8 text-balance">
                {questions[currentQuestion].question}
              </h2>
              
              <div className="space-y-4">
                {questions[currentQuestion].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(option.score, index)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all ${
                      selectedOption === index
                        ? 'border-royal-purple bg-royal-purple/20 text-soft-champagne'
                        : 'border-soft-champagne/10 hover:border-soft-champagne/30 text-soft-champagne/80 hover:text-soft-champagne'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                        selectedOption === index
                          ? 'border-royal-purple bg-royal-purple'
                          : 'border-soft-champagne/30'
                      }`}>
                        {selectedOption === index && (
                          <div className="w-2 h-2 rounded-full bg-white" />
                        )}
                      </div>
                      <span>{option.text}</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Navigation */}
              <div className="flex justify-between mt-10">
                <Button
                  variant="ghost"
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                  className="text-soft-champagne/60 hover:text-soft-champagne disabled:opacity-30"
                >
                  <ArrowLeft className="mr-2 w-4 h-4" />
                  Anterior
                </Button>
                
                <Button
                  onClick={handleNext}
                  disabled={selectedOption === null}
                  className="bg-gradient-to-r from-royal-purple to-magenta-glow hover:opacity-90 text-white rounded-full px-8 disabled:opacity-50"
                >
                  {currentQuestion === questions.length - 1 ? 'Ver Resultados' : 'Siguiente'}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Trust Indicator */}
            <p className="text-center text-soft-champagne/40 text-sm mt-8">
              Más de 500 mujeres han tomado este test para iniciar su transformación
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
