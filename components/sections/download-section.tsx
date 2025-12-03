"use client"

import { Button } from "@/components/ui/button"
import { Download, Smartphone } from "lucide-react"
import Image from "next/image"

export function DownloadSection() {
  return (
    <section id="telecharger" className="py-20 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[rgb(23,238,255)]/10 via-background to-[rgb(95,140,161)]/10 -z-10" />

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgb(23,238,255)]/10 border border-[rgb(23,238,255)]/30">
            <Smartphone className="h-4 w-4 text-[rgb(23,238,255)]" />
            <span className="text-[rgb(23,238,255)] font-semibold">Téléchargement gratuit</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            <span className="text-foreground">Commencez votre recherche</span>
            <br />
            <span className="bg-gradient-to-r from-[rgb(23,238,255)] to-[rgb(95,140,161)] bg-clip-text text-transparent">
              dès aujourd'hui
            </span>
          </h2>

          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Téléchargez COLOC'ETU gratuitement sur votre smartphone et rejoignez des milliers d'étudiants qui ont déjà
            trouvé leur colocation idéale.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a href="#" className="transition-transform hover:scale-105">
              <Image
                src="/google-play-badge-dark.jpg"
                alt="Disponible sur Google Play"
                width={180}
                height={60}
                className="h-14 w-auto"
              />
            </a>
            <a href="#" className="transition-transform hover:scale-105">
              <Image
                src="/app-store-badge-dark.jpg"
                alt="Télécharger sur l'App Store"
                width={180}
                height={60}
                className="h-14 w-auto"
              />
            </a>
          </div>

          <div className="pt-8">
            <Button
              size="lg"
              className="bg-gradient-to-r from-[rgb(23,238,255)] to-[rgb(95,140,161)] hover:opacity-90 transition-opacity text-black font-semibold"
            >
              <Download className="mr-2 h-5 w-5" />
              Télécharger maintenant
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
            <div className="space-y-2">
              <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[rgb(23,238,255)] to-[rgb(95,140,161)] bg-clip-text text-transparent">
                10K+
              </p>
              <p className="text-muted-foreground">Utilisateurs actifs</p>
            </div>
            <div className="space-y-2">
              <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[rgb(23,238,255)] to-[rgb(95,140,161)] bg-clip-text text-transparent">
                5K+
              </p>
              <p className="text-muted-foreground">Colocations réussies</p>
            </div>
            <div className="space-y-2">
              <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[rgb(23,238,255)] to-[rgb(95,140,161)] bg-clip-text text-transparent">
                4.8/5
              </p>
              <p className="text-muted-foreground">Note moyenne</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
