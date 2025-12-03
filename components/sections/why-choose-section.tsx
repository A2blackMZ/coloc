"use client"

import { CheckCircle2 } from "lucide-react"

const benefits = [
  "Matching intelligent basé sur vos préférences et votre style de vie",
  "Vérification d'identité et notation des utilisateurs pour votre sécurité",
  "Paiements sécurisés via Mobile Money avec traçabilité complète",
  "Réduction des frais intermédiaires jusqu'à 50%",
  "Support client réactif disponible 7j/7",
  "Application multilingue et accessible à tous",
]

export function WhyChooseSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-[rgb(23,238,255)]/5 via-background to-[rgb(95,140,161)]/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            <span className="bg-gradient-to-r from-[rgb(23,238,255)] to-[rgb(95,140,161)] bg-clip-text text-transparent">
              L'écosystème complet
            </span>{" "}
            <span className="text-foreground">pour votre colocation</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            COLOC'ETU est la solution innovante qui révolutionne la colocation étudiante en réunissant sécurité,
            transparence et flexibilité sur une plateforme unique.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 text-left">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 rounded-lg hover:bg-muted/50 transition-colors animate-in fade-in slide-in-from-bottom duration-500"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CheckCircle2 className="h-6 w-6 text-[rgb(23,238,255)] flex-shrink-0 mt-0.5" />
                <p className="text-foreground leading-relaxed">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
