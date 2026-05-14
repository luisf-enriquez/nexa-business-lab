import { BrevoClient } from "@getbrevo/brevo"

const BREVO_API_KEY = process.env.BREVO_API_KEY!
const BREVO_SENDER_EMAIL = process.env.BREVO_SENDER_EMAIL!
const BREVO_SENDER_NAME = process.env.BREVO_SENDER_NAME!
const NEXA_NOTIFICATION_EMAIL = process.env.NEXA_NOTIFICATION_EMAIL!

function getBrevoClient() {
  return new BrevoClient({ apiKey: BREVO_API_KEY })
}

export interface ContactFormData {
  nombre: string
  email: string
  telefono: string
  situacion: string
  interes: string
  mensaje: string
}

export async function sendClientConfirmationEmail(data: ContactFormData) {
  const client = getBrevoClient()

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"></head>
    <body style="margin:0;padding:0;background-color:#f8f6f2;font-family:Georgia,'Times New Roman',serif;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8f6f2;padding:40px 20px;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:16px;overflow:hidden;">
              <!-- Header -->
              <tr>
                <td style="background-color:#0a1628;padding:40px 40px 30px;text-align:center;">
                  <h1 style="color:#f8f6f2;font-size:24px;margin:0;font-family:Georgia,'Times New Roman',serif;">NEXA Business Lab</h1>
                  <p style="color:#d4a853;font-size:14px;margin:8px 0 0;letter-spacing:2px;text-transform:uppercase;">Transformación Profesional</p>
                </td>
              </tr>
              <!-- Body -->
              <tr>
                <td style="padding:40px;">
                  <h2 style="color:#0a1628;font-size:20px;margin:0 0 20px;font-family:Georgia,'Times New Roman',serif;">¡Hola ${data.nombre}!</h2>
                  <p style="color:#0a1628;font-size:16px;line-height:1.7;margin:0 0 20px;">
                    Hemos recibido tu solicitud exitosamente. Gracias por dar el primer paso hacia tu transformación profesional.
                  </p>
                  <p style="color:#0a1628;font-size:16px;line-height:1.7;margin:0 0 20px;">
                    Tu interés en <strong>${data.interes}</strong> ha sido registrado. Nuestro equipo revisará tu información y nos pondremos en contacto contigo en las próximas 24 horas.
                  </p>
                  <p style="color:#0a1628;font-size:16px;line-height:1.7;margin:0 0 30px;">
                    Si aún no lo has hecho, puedes agendar directamente tu cita estratégica gratuita:
                  </p>
                  <!-- CTA Button -->
                  <table width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td align="center">
                        <a href="https://calendly.com/nexabussinesslab/30min" target="_blank" style="display:inline-block;background-color:#6b21a8;color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:50px;font-size:16px;font-weight:500;">
                          Agendar Cita Estratégica
                        </a>
                      </td>
                    </tr>
                  </table>
                  <p style="color:#6b7280;font-size:14px;line-height:1.6;margin:30px 0 0;text-align:center;">
                    Sin compromiso. Sin presión. Solo una conversación honesta sobre tu futuro profesional.
                  </p>
                </td>
              </tr>
              <!-- Footer -->
              <tr>
                <td style="background-color:#0a1628;padding:30px 40px;text-align:center;">
                  <p style="color:#f8f6f2;font-size:13px;margin:0;opacity:0.7;">
                    © ${new Date().getFullYear()} NEXA Business Lab. Todos los derechos reservados.
                  </p>
                  <p style="color:#d4a853;font-size:12px;margin:8px 0 0;">
                    Colombia
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `

  const res = await client.transactionalEmails.sendTransacEmail({
    sender: { name: BREVO_SENDER_NAME, email: BREVO_SENDER_EMAIL },
    to: [{ email: data.email, name: data.nombre }],
    subject: "¡Hemos recibido tu solicitud! - NEXA Business Lab",
    htmlContent,
  })

  console.log(`Client confirmation email sent to ${data.email}, messageId: ${res.messageId}`)
}

export async function sendNexaNotificationEmail(data: ContactFormData) {
  const client = getBrevoClient()

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"></head>
    <body style="margin:0;padding:0;background-color:#f3f4f6;font-family:Arial,Helvetica,sans-serif;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f3f4f6;padding:40px 20px;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:12px;overflow:hidden;">
              <!-- Header -->
              <tr>
                <td style="background-color:#6b21a8;padding:24px 40px;">
                  <h1 style="color:#ffffff;font-size:20px;margin:0;">Nuevo Lead - Formulario de Contacto</h1>
                </td>
              </tr>
              <!-- Body -->
              <tr>
                <td style="padding:32px 40px;">
                  <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
                    <tr>
                      <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;">
                        <strong style="color:#6b7280;font-size:13px;text-transform:uppercase;letter-spacing:1px;">Nombre</strong><br>
                        <span style="color:#0a1628;font-size:16px;">${data.nombre}</span>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;">
                        <strong style="color:#6b7280;font-size:13px;text-transform:uppercase;letter-spacing:1px;">Email</strong><br>
                        <a href="mailto:${data.email}" style="color:#6b21a8;font-size:16px;">${data.email}</a>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;">
                        <strong style="color:#6b7280;font-size:13px;text-transform:uppercase;letter-spacing:1px;">Teléfono / WhatsApp</strong><br>
                        <span style="color:#0a1628;font-size:16px;">${data.telefono}</span>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;">
                        <strong style="color:#6b7280;font-size:13px;text-transform:uppercase;letter-spacing:1px;">Situación Profesional</strong><br>
                        <span style="color:#0a1628;font-size:16px;">${data.situacion}</span>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;">
                        <strong style="color:#6b7280;font-size:13px;text-transform:uppercase;letter-spacing:1px;">Interés</strong><br>
                        <span style="color:#0a1628;font-size:16px;">${data.interes}</span>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:12px 0;">
                        <strong style="color:#6b7280;font-size:13px;text-transform:uppercase;letter-spacing:1px;">Mensaje</strong><br>
                        <span style="color:#0a1628;font-size:16px;">${data.mensaje || "No proporcionó mensaje adicional."}</span>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              <!-- Footer -->
              <tr>
                <td style="background-color:#f9fafb;padding:20px 40px;text-align:center;">
                  <p style="color:#9ca3af;font-size:12px;margin:0;">
                    Este email fue generado automáticamente desde el formulario de contacto de nexabusinesslab.com
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `

  const res = await client.transactionalEmails.sendTransacEmail({
    sender: { name: BREVO_SENDER_NAME, email: BREVO_SENDER_EMAIL },
    to: [{ email: NEXA_NOTIFICATION_EMAIL, name: "NEXA Business Lab" }],
    subject: `Nuevo lead: ${data.nombre} - ${data.interes}`,
    htmlContent,
  })

  console.log(`Notification email sent to ${NEXA_NOTIFICATION_EMAIL}, messageId: ${res.messageId}`)
}
