"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Search, MapPin, Filter } from "lucide-react"
import LightRays from "@/components/ui/light-rays"

export function SearchSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Light Rays Background */}
      <div className="absolute inset-0 -z-10">
        <LightRays
          raysOrigin="top-center"
          raysColor="rgb(23, 238, 255)"
          raysSpeed={1.5}
          lightSpread={0.8}
          rayLength={1.2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.05}
        />
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Left */}
          <div className="relative animate-in fade-in slide-in-from-left duration-700">
            <Image
              src="/images/exemple1.png"
              alt="Recherche de colocation"
              width={500}
              height={500}
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[rgb(95,140,161)]/30 rounded-full blur-2xl" />
          </div>

          {/* Content Right */}
          <div className="space-y-6 animate-in fade-in slide-in-from-right duration-700 delay-300">
            <div className="inline-block px-4 py-2 rounded-full bg-[rgb(23,238,255)]/10 border border-[rgb(23,238,255)]/30">
              <span className="text-[rgb(23,238,255)] font-semibold">Recherche simplifiée</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Trouvez votre{" "}
              <span className="bg-gradient-to-r from-[rgb(23,238,255)] to-[rgb(95,140,161)] bg-clip-text text-transparent">
                colocation de rêve
              </span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Découvrez COLOC'ETU, l'application innovante qui vous permet de rechercher et de trouver le colocataire
              idéal tout en bénéficiant de réductions sur les frais intermédiaires. Grâce à une interface intuitive et
              des outils performants, connectez-vous aux meilleures opportunités de colocation.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[rgb(23,238,255)]/10">
                  <Search className="h-5 w-5 text-[rgb(23,238,255)]" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Recherche avancée</h4>
                  <p className="text-sm text-muted-foreground">
                    Filtrez par budget, localisation, et préférences de vie
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[rgb(95,140,161)]/10">
                  <MapPin className="h-5 w-5 text-[rgb(95,140,161)]" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Carte interactive</h4>
                  <p className="text-sm text-muted-foreground">
                    Visualisez les logements disponibles près de votre campus
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[rgb(142,143,148)]/10">
                  <Filter className="h-5 w-5 text-[rgb(142,143,148)]" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Filtres intelligents</h4>
                  <p className="text-sm text-muted-foreground">
                    Trouvez rapidement grâce à nos critères de recherche précis
                  </p>
                </div>
              </div>
            </div>

            <Button
              size="lg"
              className="bg-gradient-to-r from-[rgb(23,238,255)] to-[rgb(95,140,161)] hover:opacity-90 transition-opacity text-black font-semibold"
            >
              Commencer ma recherche
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
