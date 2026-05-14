import { NextRequest, NextResponse } from "next/server"
import { sendClientConfirmationEmail, sendNexaNotificationEmail, type ContactFormData } from "@/lib/brevo"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const { nombre, email, telefono, situacion, interes, mensaje } = body as ContactFormData

    if (!nombre || !email || !telefono || !situacion || !interes) {
      return NextResponse.json(
        { error: "Todos los campos obligatorios deben ser completados." },
        { status: 400 }
      )
    }

    const formData: ContactFormData = { nombre, email, telefono, situacion, interes, mensaje: mensaje || "" }

    const results = await Promise.allSettled([
      sendClientConfirmationEmail(formData),
      sendNexaNotificationEmail(formData),
    ])

    results.forEach((result, i) => {
      if (result.status === "rejected") {
        console.error(`Brevo email ${i} failed:`, result.reason)
      }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json({ success: true })
  }
}
