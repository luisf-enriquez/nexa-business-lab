import type { Metadata } from 'next'
import { Cinzel, Montserrat } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const cinzel = Cinzel({ 
  subsets: ['latin'],
  variable: '--font-cinzel',
  display: 'swap',
})

const montserrat = Montserrat({ 
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'NEXA Business Lab | Reinvención Profesional Femenina',
  description: 'El laboratorio donde mujeres rediseñan su vida profesional y crean su independencia financiera. Transforma tu talento en un negocio rentable alineado con tu propósito.',
  keywords: 'reinvención profesional femenina, marca personal femenina, negocios con propósito, independencia financiera femenina, mentoría para mujeres profesionales, liderazgo femenino',
  authors: [{ name: 'NEXA Business Lab' }],
  openGraph: {
    title: 'NEXA Business Lab | Reinvención Profesional Femenina',
    description: 'El laboratorio donde mujeres rediseñan su vida profesional y crean su independencia financiera.',
    type: 'website',
    locale: 'es_CO',
    siteName: 'NEXA Business Lab',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NEXA Business Lab | Reinvención Profesional Femenina',
    description: 'El laboratorio donde mujeres rediseñan su vida profesional y crean su independencia financiera.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport = {
  themeColor: '#0B1229',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${cinzel.variable} ${montserrat.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
