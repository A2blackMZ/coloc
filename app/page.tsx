"use client"

import { useState, useEffect } from "react"
import { Moon, Sun, Menu, X, Home, Zap, Download, Mail, BookOpen, Info } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { HeroSection } from "@/components/sections/hero-section"
import { FeaturesSection } from "@/components/sections/features-section"
import { SearchSection } from "@/components/sections/search-section"
import { RenterSection } from "@/components/sections/renter-section"
import { OwnerSection } from "@/components/sections/owner-section"
import { WhyChooseSection } from "@/components/sections/why-choose-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { DownloadSection } from "@/components/sections/download-section"

export default function HomePage() {
  const [isDark, setIsDark] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isSticky, setIsSticky] = useState(false)

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDark])

  useEffect(() => {
    const handleScroll = () => {
      const navElement = document.getElementById("navbar")
      if (navElement) {
        const navTop = navElement.offsetTop
        setIsSticky(window.scrollY > navTop)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setMobileMenuOpen(false)
    }
  }

  const navItems = [
    { id: "accueil", label: "Accueil", icon: Home },
    { id: "fonctionnalites", label: "Fonctionnalités", icon: Zap },
    { id: "blog", label: "Blog", icon: BookOpen },
    { id: "a-propos", label: "À propos", icon: Info },
    { id: "contact", label: "Contact", icon: Mail },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Navbar */}
      <nav
        id="navbar"
        className={`z-50 bg-background/80 backdrop-blur-md transition-all duration-300 ${
          isSticky ? "fixed top-0 left-0 right-0 shadow-lg" : "relative"
        }`}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <Image src="/images/colocetu.png" alt="COLOC'ETU Logo" width={50} height={50} className="h-12 w-12" />
              <span className="text-2xl font-bold bg-gradient-to-r from-[rgb(23,238,255)] to-[rgb(95,140,161)] bg-clip-text text-transparent">
                COLOC'ETU
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-6">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="flex items-center gap-2 text-foreground/80 hover:text-[rgb(23,238,255)] transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                )
              })}

              <Button
                onClick={() => scrollToSection("telecharger")}
                className="bg-gradient-to-r from-[rgb(23,238,255)] to-[rgb(95,140,161)] text-black hover:opacity-90 transition-opacity"
              >
                <Download className="h-4 w-4 mr-2" />
                Télécharger
              </Button>

              <Button variant="ghost" size="icon" onClick={() => setIsDark(!isDark)} className="ml-2">
                {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 md:hidden">
              <Button variant="ghost" size="icon" onClick={() => setIsDark(!isDark)}>
                {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
              <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="mt-4 flex flex-col gap-4 pb-4 md:hidden animate-in slide-in-from-top">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="flex items-center gap-2 text-foreground/80 hover:text-[rgb(23,238,255)] transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                )
              })}
              <Button
                onClick={() => scrollToSection("telecharger")}
                className="bg-gradient-to-r from-[rgb(23,238,255)] to-[rgb(95,140,161)] text-black w-full"
              >
                <Download className="h-4 w-4 mr-2" />
                Télécharger
              </Button>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <HeroSection />
        <FeaturesSection />
        <SearchSection />
        <RenterSection />
        <OwnerSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <DownloadSection />
      </main>

      <footer className="border-t border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Image src="/images/colocetu.png" alt="COLOC'ETU" width={40} height={40} />
                <span className="text-xl font-bold bg-gradient-to-r from-[rgb(23,238,255)] to-[rgb(95,140,161)] bg-clip-text text-transparent">
                  COLOC'ETU
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                La solution innovante pour trouver votre colocataire idéal au Bénin. Simplicité, sécurité et
                convivialité.
              </p>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="h-8 w-8 rounded-full bg-[rgb(23,238,255)]/10 flex items-center justify-center hover:bg-[rgb(23,238,255)]/20 transition-colors"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="h-8 w-8 rounded-full bg-[rgb(23,238,255)]/10 flex items-center justify-center hover:bg-[rgb(23,238,255)]/20 transition-colors"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="h-8 w-8 rounded-full bg-[rgb(23,238,255)]/10 flex items-center justify-center hover:bg-[rgb(23,238,255)]/20 transition-colors"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-foreground">Navigation</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <button
                    onClick={() => scrollToSection("accueil")}
                    className="hover:text-[rgb(23,238,255)] transition-colors"
                  >
                    Accueil
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("fonctionnalites")}
                    className="hover:text-[rgb(23,238,255)] transition-colors"
                  >
                    Fonctionnalités
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("temoignages")}
                    className="hover:text-[rgb(23,238,255)] transition-colors"
                  >
                    Témoignages
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("blog")}
                    className="hover:text-[rgb(23,238,255)] transition-colors"
                  >
                    Blog
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-foreground">Légal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-[rgb(23,238,255)] transition-colors">
                    Mentions légales
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[rgb(23,238,255)] transition-colors">
                    Politique de confidentialité
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[rgb(23,238,255)] transition-colors">
                    Conditions d'utilisation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[rgb(23,238,255)] transition-colors">
                    CGU
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4 text-foreground">Contact</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[rgb(23,238,255)]" />
                  contact@colocetu.com
                </li>
                <li className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-[rgb(23,238,255)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  +229 XX XX XX XX
                </li>
                <li className="flex items-start gap-2">
                  <svg
                    className="h-4 w-4 text-[rgb(23,238,255)] mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span>Cotonou, Bénin</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-border">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-muted-foreground text-center md:text-left">
                © 2025 COLOC'ETU. Tous droits réservés. Fait avec ❤️ au Bénin.
              </p>
              <div className="flex gap-4 text-sm text-muted-foreground">
                <a href="#" className="hover:text-[rgb(23,238,255)] transition-colors">
                  Aide
                </a>
                <span>•</span>
                <a href="#" className="hover:text-[rgb(23,238,255)] transition-colors">
                  FAQ
                </a>
                <span>•</span>
                <a href="#" className="hover:text-[rgb(23,238,255)] transition-colors">
                  Support
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
