import Link from "next/link"
import Image from "next/image"
import { Instagram, Facebook, Linkedin, Youtube } from "lucide-react"

const navigation = {
  main: [
    { name: "Inicio", href: "/" },
    { name: "Quiénes Somos", href: "/quienes-somos" },
    { name: "Servicios", href: "/servicios" },
    { name: "Academia", href: "/academia" },
    { name: "Blog", href: "/blog" },
    { name: "Contacto", href: "/contacto" },
  ],
  legal: [
    { name: "Política de Privacidad", href: "/legal/privacidad" },
    { name: "Términos y Condiciones", href: "/legal/terminos" },
    { name: "Consentimiento Informado", href: "/legal/consentimiento" },
    { name: "Tratamiento de Datos", href: "/legal/datos" },
  ],
  social: [
    { name: "Instagram", href: "https://instagram.com/nexabusinesslab", icon: Instagram },
    { name: "Facebook", href: "https://facebook.com/nexabusinesslab", icon: Facebook },
    { name: "LinkedIn", href: "https://linkedin.com/company/nexabusinesslab", icon: Linkedin },
    { name: "YouTube", href: "https://youtube.com/@nexabusinesslab", icon: Youtube },
  ],
}

export function Footer() {
  return (
    <footer className="bg-deep-navy text-soft-champagne">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Image
              src="/images/nexa-logo.png"
              alt="NEXA Business Lab"
              width={160}
              height={70}
              className="h-16 w-auto mb-6"
            />
            <p className="text-soft-champagne/80 text-sm leading-relaxed mb-6">
              El laboratorio donde mujeres rediseñan su vida profesional y crean su independencia financiera.
            </p>
            <div className="flex gap-4">
              {navigation.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-soft-champagne/10 flex items-center justify-center hover:bg-royal-purple transition-colors"
                  aria-label={item.name}
                >
                  <item.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="font-serif text-sunset-gold text-lg mb-6">Navegación</h3>
            <ul className="space-y-3">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-soft-champagne/80 hover:text-sunset-gold transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs Column */}
          <div>
            <h3 className="font-serif text-sunset-gold text-lg mb-6">Programas</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/academia#nexa-lab" className="text-soft-champagne/80 hover:text-sunset-gold transition-colors text-sm">
                  NEXA LAB
                </Link>
              </li>
              <li>
                <Link href="/academia#nexa-pro" className="text-soft-champagne/80 hover:text-sunset-gold transition-colors text-sm">
                  NEXA PRO
                </Link>
              </li>
              <li>
                <Link href="/academia#nexa-elite" className="text-soft-champagne/80 hover:text-sunset-gold transition-colors text-sm">
                  NEXA ELITE
                </Link>
              </li>
              <li>
                <Link href="/test" className="text-soft-champagne/80 hover:text-sunset-gold transition-colors text-sm">
                  Test Diagnóstico
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-serif text-sunset-gold text-lg mb-6">Contacto</h3>
            <ul className="space-y-3 text-sm text-soft-champagne/80">
              <li>
                <a href="mailto:hola@nexabusinesslab.com" className="hover:text-sunset-gold transition-colors">
                  hola@nexabusinesslab.com
                </a>
              </li>
              <li>Colombia</li>
            </ul>
            <div className="mt-6">
              <Link
                href="/contacto"
                className="inline-block bg-gradient-to-r from-royal-purple to-magenta-glow text-white text-sm font-medium px-6 py-3 rounded-md hover:opacity-90 transition-opacity"
              >
                Aplicar a NEXA
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Legal Footer */}
      <div className="border-t border-soft-champagne/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-soft-champagne/60">
              © {new Date().getFullYear()} NEXA Business Lab. Todos los derechos reservados.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {navigation.legal.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-xs text-soft-champagne/60 hover:text-sunset-gold transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <p className="text-xs text-soft-champagne/60">
              Ley 1581 de 2012 - Protección de Datos Personales
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
