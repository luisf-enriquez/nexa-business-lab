"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/quienes-somos", label: "Quiénes Somos" },
  { href: "/servicios", label: "Servicios" },
  { href: "/academia", label: "Academia" },
  { href: "/blog", label: "Blog" },
  { href: "/contacto", label: "Contacto" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-deep-navy backdrop-blur-md shadow-lg py-2"
          : "bg-transparent py-4"
      )}
    >
      <div className="container mx-auto px-6">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/images/nexa-logo.png"
              alt="NEXA Business Lab"
              width={140}
              height={60}
              className={cn(
                "transition-all duration-300",
                scrolled ? "h-12 w-auto" : "h-14 w-auto"
              )}
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-soft-champagne/90 hover:text-soft-champagne text-sm tracking-wide underline-animation transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <Button
              variant="outline"
              className="bg-transparent border-soft-champagne/30 text-soft-champagne hover:bg-soft-champagne/10 hover:text-soft-champagne hover:border-soft-champagne/50 rounded-full px-6"
              asChild
            >
              <a href="https://calendly.com/nexabussinesslab/30min" target="_blank" rel="noopener noreferrer">Agenda tu Cita</a>
            </Button>
            <Button
              className="bg-royal-purple hover:bg-royal-purple/90 text-white rounded-full px-6 btn-premium"
              asChild
            >
              <Link href="/contacto">Aplicar a NEXA</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-soft-champagne p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        <div
          className={cn(
            "lg:hidden fixed inset-0 top-16 bg-deep-navy/98 backdrop-blur-lg transition-all duration-300 flex flex-col",
            isOpen ? "opacity-100 visible" : "opacity-0 invisible"
          )}
        >
          <div className="flex flex-col items-center justify-center flex-1 gap-6 p-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-soft-champagne text-xl font-serif tracking-wider hover:text-sunset-gold transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-4 mt-8 w-full max-w-xs">
              <Button
                variant="outline"
                className="bg-transparent border-soft-champagne/30 text-soft-champagne hover:bg-soft-champagne/10 hover:text-soft-champagne rounded-full w-full"
                asChild
              >
                <a href="https://calendly.com/nexabussinesslab/30min" target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)}>
                  Agenda tu Cita Estratégica
                </a>
              </Button>
              <Button
                className="bg-royal-purple hover:bg-royal-purple/90 text-white rounded-full w-full"
                asChild
              >
                <Link href="/contacto" onClick={() => setIsOpen(false)}>
                  Aplicar a NEXA
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
