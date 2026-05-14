"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Loader2, CheckCircle } from "lucide-react"

const situacionOptions = [
  "Empleada buscando emprender",
  "Ya tengo un negocio pero no crece",
  "Freelancer queriendo escalar",
  "En transición de carrera",
  "Otro"
]

const interesOptions = [
  "NEXA LAB (Nivel 1)",
  "NEXA PRO (Nivel 2)",
  "NEXA ELITE (Nivel 3)",
  "No estoy segura, necesito orientación",
  "Servicios individuales"
]

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    situacion: "",
    interes: "",
    mensaje: "",
    acepta_politica: false
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
    } catch (err) {
      console.error("Contact form submission error:", err)
    }

    window.open("https://calendly.com/nexabussinesslab/30min", "_blank", "noopener,noreferrer")
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }))
  }

  if (isSubmitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-6">
          <CheckCircle size={32} className="text-green-600" />
        </div>
        <h3 className="font-serif text-2xl text-deep-navy mb-4">
          ¡Gracias por contactarnos!
        </h3>
        <p className="text-deep-navy/60 mb-6">
          Hemos recibido tu solicitud. Nos pondremos en contacto contigo 
          en las próximas 24 horas para agendar tu cita estratégica.
        </p>
        <p className="text-deep-navy/40 text-sm">
          Revisa tu bandeja de entrada y spam por si acaso.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name & Email Row */}
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="nombre" className="block text-sm font-medium text-deep-navy mb-2">
            Nombre completo *
          </label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            required
            value={formData.nombre}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-deep-navy/10 focus:border-royal-purple focus:ring-2 focus:ring-royal-purple/20 outline-none transition-all"
            placeholder="Tu nombre"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-deep-navy mb-2">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-deep-navy/10 focus:border-royal-purple focus:ring-2 focus:ring-royal-purple/20 outline-none transition-all"
            placeholder="tu@email.com"
          />
        </div>
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="telefono" className="block text-sm font-medium text-deep-navy mb-2">
          Teléfono / WhatsApp *
        </label>
        <input
          type="tel"
          id="telefono"
          name="telefono"
          required
          value={formData.telefono}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-xl border border-deep-navy/10 focus:border-royal-purple focus:ring-2 focus:ring-royal-purple/20 outline-none transition-all"
          placeholder="+57 300 000 0000"
        />
      </div>

      {/* Situación Profesional */}
      <div>
        <label htmlFor="situacion" className="block text-sm font-medium text-deep-navy mb-2">
          Situación profesional actual *
        </label>
        <select
          id="situacion"
          name="situacion"
          required
          value={formData.situacion}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-xl border border-deep-navy/10 focus:border-royal-purple focus:ring-2 focus:ring-royal-purple/20 outline-none transition-all bg-white"
        >
          <option value="">Selecciona una opción</option>
          {situacionOptions.map((option, index) => (
            <option key={index} value={option}>{option}</option>
          ))}
        </select>
      </div>

      {/* Interés */}
      <div>
        <label htmlFor="interes" className="block text-sm font-medium text-deep-navy mb-2">
          ¿En qué programa estás interesada? *
        </label>
        <select
          id="interes"
          name="interes"
          required
          value={formData.interes}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-xl border border-deep-navy/10 focus:border-royal-purple focus:ring-2 focus:ring-royal-purple/20 outline-none transition-all bg-white"
        >
          <option value="">Selecciona una opción</option>
          {interesOptions.map((option, index) => (
            <option key={index} value={option}>{option}</option>
          ))}
        </select>
      </div>

      {/* Mensaje */}
      <div>
        <label htmlFor="mensaje" className="block text-sm font-medium text-deep-navy mb-2">
          Cuéntanos brevemente tu situación
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={4}
          value={formData.mensaje}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-xl border border-deep-navy/10 focus:border-royal-purple focus:ring-2 focus:ring-royal-purple/20 outline-none transition-all resize-none"
          placeholder="¿Qué te gustaría lograr? ¿Cuál es tu mayor desafío actual?"
        />
      </div>

      {/* Privacy Policy */}
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="acepta_politica"
          name="acepta_politica"
          required
          checked={formData.acepta_politica}
          onChange={handleChange}
          className="mt-1 w-4 h-4 rounded border-deep-navy/20 text-royal-purple focus:ring-royal-purple"
        />
        <label htmlFor="acepta_politica" className="text-sm text-deep-navy/60">
          Acepto la{" "}
          <a href="/politica-privacidad" className="text-royal-purple hover:underline">
            política de privacidad
          </a>{" "}
          y el{" "}
          <a href="/tratamiento-datos" className="text-royal-purple hover:underline">
            tratamiento de datos personales
          </a>{" "}
          según la Ley 1581 de 2012. *
        </label>
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-royal-purple hover:bg-royal-purple/90 text-white rounded-full py-6 text-base font-medium disabled:opacity-50"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Enviando...
          </>
        ) : (
          "Agendar Cita Estratégica"
        )}
      </Button>

      <p className="text-center text-deep-navy/40 text-xs">
        Al enviar este formulario, recibirás un email de confirmación con los siguientes pasos.
      </p>
    </form>
  )
}
