"use client"

import { SpotlightCard } from "@/components/ui/spotlight-card"
import { Shield, Zap, Users, Lock, TrendingUp, Globe } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Sécurité garantie",
    description: "Vérification d'identité et système de notation pour des rencontres en toute confiance.",
  },
  {
    icon: Zap,
    title: "Matching intelligent",
    description: "Algorithme avancé pour trouver des colocataires compatibles selon vos préférences.",
  },
  {
    icon: Users,
    title: "Communauté active",
    description: "Rejoignez des milliers d'étudiants qui ont déjà trouvé leur colocation idéale.",
  },
  {
    icon: Lock,
    title: "Paiements sécurisés",
    description: "Transactions protégées via Mobile Money pour une gestion simplifiée des loyers.",
  },
  {
    icon: TrendingUp,
    title: "Économies garanties",
    description: "Réduisez vos frais de recherche et d'intermédiaires jusqu'à 50%.",
  },
  {
    icon: Globe,
    title: "Interface intuitive",
    description: "Application facile à utiliser, disponible en français et accessible à tous.",
  },
]

export function FeaturesSection() {
  return (
    <section id="fonctionnalites" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            <span className="bg-gradient-to-r from-[rgb(23,238,255)] to-[rgb(95,140,161)] bg-clip-text text-transparent">
              Pourquoi choisir
            </span>{" "}
            <span className="text-foreground">COLOC'ETU ?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Découvrez les fonctionnalités qui font de COLOC'ETU la plateforme de référence pour la colocation étudiante
            au Bénin.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <SpotlightCard
              key={index}
              className="p-6 animate-in fade-in slide-in-from-bottom duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col items-start space-y-4">
                <div className="p-3 rounded-lg bg-gradient-to-br from-[rgb(23,238,255)]/20 to-[rgb(95,140,161)]/20">
                  <feature.icon className="h-6 w-6 text-[rgb(23,238,255)]" />
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}
