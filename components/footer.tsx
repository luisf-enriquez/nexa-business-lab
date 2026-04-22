import Link from "next/link"
import { Instagram, Facebook, Linkedin, Youtube } from "lucide-react"

const footerLinks = {
  navegacion: [
    { href: "/", label: "Inicio" },
    { href: "/quienes-somos", label: "Quiénes Somos" },
    { href: "/servicios", label: "Servicios" },
    { href: "/academia", label: "Academia" },
{ href: "/blog", label: "Blog" },
  { href: "/test-diagnostico", label: "Test Diagnóstico" },
  { href: "/contacto", label: "Contacto" },
  ],
  programas: [
    { href: "/academia#nexa-lab", label: "NEXA LAB" },
    { href: "/academia#nexa-pro", label: "NEXA PRO" },
    { href: "/academia#nexa-elite", label: "NEXA ELITE" },
    { href: "/diagnostico", label: "Test Diagnóstico" },
  ],
  legal: [
    { href: "/politica-privacidad", label: "Política de Privacidad" },
    { href: "/terminos-condiciones", label: "Términos y Condiciones" },
    { href: "/consentimiento-informado", label: "Consentimiento Informado" },
    { href: "/tratamiento-datos", label: "Tratamiento de Datos" },
  ],
}

const socialLinks = [
  { href: "https://instagram.com/nexabusinesslab", icon: Instagram, label: "Instagram" },
  { href: "https://facebook.com/nexabusinesslab", icon: Facebook, label: "Facebook" },
  { href: "https://linkedin.com/company/nexabusinesslab", icon: Linkedin, label: "LinkedIn" },
  { href: "https://youtube.com/@nexabusinesslab", icon: Youtube, label: "YouTube" },
]

export function Footer() {
  return (
    <footer className="bg-deep-navy text-soft-champagne">
      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <h3 className="font-serif text-3xl tracking-wider">NEXA</h3>
              <p className="text-xs tracking-widest text-soft-champagne/60 uppercase mt-1">
                Business Lab
              </p>
            </Link>
            <p className="text-soft-champagne/70 text-sm leading-relaxed mb-6">
              El laboratorio donde mujeres rediseñan su vida profesional y crean su independencia financiera.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-soft-champagne/20 flex items-center justify-center hover:bg-royal-purple hover:border-royal-purple transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="font-serif text-lg tracking-wide mb-6">Navegación</h4>
            <ul className="space-y-3">
              {footerLinks.navegacion.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-soft-champagne/70 hover:text-sunset-gold text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs Column */}
          <div>
            <h4 className="font-serif text-lg tracking-wide mb-6">Programas</h4>
            <ul className="space-y-3">
              {footerLinks.programas.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-soft-champagne/70 hover:text-sunset-gold text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h4 className="font-serif text-lg tracking-wide mb-6">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-soft-champagne/70 hover:text-sunset-gold text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-soft-champagne/10">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p className="text-soft-champagne/50 text-xs">
              © {new Date().getFullYear()} NEXA Business Lab. Todos los derechos reservados.
            </p>
            <p className="text-soft-champagne/50 text-xs">
              Protección de datos personales según Ley 1581 de 2012 (Colombia)
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
