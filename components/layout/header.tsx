"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Inicio", href: "/" },
  { name: "Quiénes Somos", href: "/quienes-somos" },
  { name: "Servicios", href: "/servicios" },
  { name: "Academia", href: "/academia" },
  { name: "Blog", href: "/blog" },
  { name: "Contacto", href: "/contacto" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-deep-navy/95 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="relative z-10">
            <Image
              src="/images/nexa-logo.png"
              alt="NEXA Business Lab"
              width={140}
              height={60}
              className="h-14 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors underline-animation",
                  isScrolled
                    ? "text-soft-champagne hover:text-sunset-gold"
                    : "text-soft-champagne hover:text-sunset-gold"
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <Button
              asChild
              variant="outline"
              className="border-sunset-gold text-sunset-gold hover:bg-sunset-gold hover:text-deep-navy font-medium"
            >
              <a href="https://calendly.com/nexabussinesslab/30min" target="_blank" rel="noopener noreferrer">Agenda tu Cita</a>
            </Button>
            <Button
              asChild
              className="bg-gradient-to-r from-royal-purple to-magenta-glow hover:opacity-90 text-white font-medium btn-premium"
            >
              <Link href="/contacto">Aplicar a NEXA</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden relative z-10 text-soft-champagne"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={cn(
            "lg:hidden fixed inset-0 bg-deep-navy/98 backdrop-blur-lg transition-all duration-300",
            isMobileMenuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          )}
        >
          <div className="flex flex-col items-center justify-center h-full gap-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-xl font-serif text-soft-champagne hover:text-sunset-gold transition-colors"
              >
                {item.name}
              </Link>
            ))}
            <div className="flex flex-col gap-4 mt-8">
              <Button
                asChild
                variant="outline"
                className="border-sunset-gold text-sunset-gold hover:bg-sunset-gold hover:text-deep-navy"
              >
                <a href="https://calendly.com/nexabussinesslab/30min" target="_blank" rel="noopener noreferrer">Agenda tu Cita Estratégica</a>
              </Button>
              <Button
                asChild
                className="bg-gradient-to-r from-royal-purple to-magenta-glow text-white"
              >
                <Link href="/contacto">Aplicar a NEXA</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
