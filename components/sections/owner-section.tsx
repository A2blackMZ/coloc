"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Home, TrendingUp, FileCheck } from "lucide-react";

export function OwnerSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Left */}
          <div className="relative animate-in fade-in slide-in-from-left duration-700">
            <Image
              src="/images/exemple4.png"
              alt="Gestion propriétaire"
              width={500}
              height={500}
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-[rgb(95,140,161)]/30 rounded-full blur-3xl" />
          </div>

          {/* Content Right */}
          <div className="space-y-6 animate-in fade-in slide-in-from-right duration-700 delay-300">
            <div className="inline-block px-4 py-2 rounded-full bg-[rgb(23,238,255)]/10 border border-[rgb(23,238,255)]/30">
              <span className="text-[rgb(23,238,255)] font-semibold">
                Pour les propriétaires
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-[rgb(23,238,255)] to-[rgb(95,140,161)] bg-clip-text text-transparent">
                Optimisez la gestion
              </span>{" "}
              de vos biens
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Découvrez COLOC'ETU, la solution de gestion locative qui
              révolutionne la manière de gérer vos biens. Bénéficiez d'un suivi
              automatisé des paiements, de contrats certifiés et d'une
              communication facilitée avec vos locataires. Réduisez les risques
              d'impayés et optimisez la rentabilité de vos investissements.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[rgb(23,238,255)]/10">
                  <Home className="h-5 w-5 text-[rgb(23,238,255)]" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Gestion centralisée</h4>
                  <p className="text-sm text-muted-foreground">
                    Gérez tous vos biens depuis une seule interface
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[rgb(95,140,161)]/10">
                  <TrendingUp className="h-5 w-5 text-[rgb(95,140,161)]" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Suivi automatisé</h4>
                  <p className="text-sm text-muted-foreground">
                    Recevez des notifications pour chaque paiement reçu
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[rgb(142,143,148)]/10">
                  <FileCheck className="h-5 w-5 text-[rgb(142,143,148)]" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Contrats certifiés</h4>
                  <p className="text-sm text-muted-foreground">
                    Contrats numériques sécurisés et juridiquement valables
                  </p>
                </div>
              </div>
            </div>

            <Button
              size="lg"
              className="bg-gradient-to-r from-[rgb(23,238,255)] to-[rgb(95,140,161)] hover:opacity-90 transition-opacity text-black font-semibold"
            >
              Publier mon logement
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
