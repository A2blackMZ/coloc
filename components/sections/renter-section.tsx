"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CreditCard, Calendar, Shield } from "lucide-react";

export function RenterSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content Left */}
          <div className="space-y-6 animate-in fade-in slide-in-from-left duration-700">
            <div className="inline-block px-4 py-2 rounded-full bg-[rgb(95,140,161)]/10 border border-[rgb(95,140,161)]/30">
              <span className="text-[rgb(95,140,161)] font-semibold">
                Pour les locataires
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-[rgb(95,140,161)] to-[rgb(23,238,255)] bg-clip-text text-transparent">
                Gérez votre colocation
              </span>{" "}
              en toute sérénité
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Rejoignez l'écosystème COLOC'ETU et découvrez une expérience de
              paiement de loyer sécurisée, flexible et transparente. Effectuez
              vos paiements directement via Mobile Money, à votre rythme, tout
              en profitant d'une gestion simplifiée de vos transactions
              locatives.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[rgb(23,238,255)]/10">
                  <CreditCard className="h-5 w-5 text-[rgb(23,238,255)]" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Paiement Mobile Money</h4>
                  <p className="text-sm text-muted-foreground">
                    Payez votre loyer facilement via MTN, Moov ou Celtiis
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[rgb(95,140,161)]/10">
                  <Calendar className="h-5 w-5 text-[rgb(95,140,161)]" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Paiements flexibles</h4>
                  <p className="text-sm text-muted-foreground">
                    Fractionnez vos paiements selon votre rythme
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-[rgb(142,143,148)]/10">
                  <Shield className="h-5 w-5 text-[rgb(142,143,148)]" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">
                    Transactions sécurisées
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Tous vos paiements sont cryptés et sécurisés
                  </p>
                </div>
              </div>
            </div>

            <Button
              size="lg"
              className="bg-gradient-to-r from-[rgb(95,140,161)] to-[rgb(23,238,255)] hover:opacity-90 transition-opacity text-white font-semibold"
            >
              Créer mon compte
            </Button>
          </div>

          {/* Image Right */}
          <div className="relative animate-in fade-in slide-in-from-right duration-700 delay-300">
            <Image
              src="/images/exemple3.png"
              alt="Gestion locataire"
              width={500}
              height={500}
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-[rgb(23,238,255)]/30 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
