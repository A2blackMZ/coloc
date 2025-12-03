"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Download, ArrowRight } from "lucide-react";
import Squares from "@/components/ui/squares";

export function HeroSection() {
  return (
    <section
      id="accueil"
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <Squares
          speed={0.5}
          squareSize={40}
          direction="diagonal"
          borderColor="rgb(23, 238, 255)"
          hoverFillColor="rgba(23, 238, 255, 0.1)"
        />
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 animate-in fade-in slide-in-from-left duration-700">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-[rgb(23,238,255)] via-[rgb(95,140,161)] to-[rgb(23,238,255)] bg-clip-text text-transparent">
                Trouvez votre colocataire idéal
              </span>
              <br />
              <span className="text-foreground">en quelques clics</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              COLOC'ETU révolutionne la recherche de colocation pour les
              étudiants au Bénin. Trouvez rapidement des colocataires
              compatibles, économisez sur les frais, et profitez d'une
              expérience simple et sécurisée.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-[rgb(23,238,255)] to-[rgb(95,140,161)] hover:opacity-90 transition-opacity text-black font-semibold"
              >
                <Download className="mr-2 h-5 w-5" />
                Télécharger maintenant
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-[rgb(23,238,255)] text-[rgb(23,238,255)] hover:bg-[rgb(23,238,255)]/10 bg-transparent"
              >
                En savoir plus
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-4 pt-4">
              <Image
                src="/google-play-badge.png"
                alt="Disponible sur Google Play"
                width={150}
                height={50}
                className="h-12 w-auto cursor-pointer hover:scale-105 transition-transform"
              />
              <Image
                src="/app-store-badge.png"
                alt="Télécharger sur l'App Store"
                width={150}
                height={50}
                className="h-12 w-auto cursor-pointer hover:scale-105 transition-transform"
              />
            </div>
          </div>

          {/* Right Image */}
          <div className="relative animate-in fade-in slide-in-from-right duration-700 delay-300">
            <div className="relative z-10">
              <Image
                src="/images/coloetu1.png"
                alt="Application COLOC'ETU"
                width={600}
                height={600}
                className="w-full h-auto drop-shadow-2xl"
              />
            </div>
            {/* Decorative Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[rgb(23,238,255)]/20 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
