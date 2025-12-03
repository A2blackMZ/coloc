"use client"

import { Star } from "lucide-react"
import Image from "next/image"
import { cn } from "@/lib/utils"

const testimonials = [
  {
    name: "Aminata K.",
    role: "Étudiante en Médecine",
    content:
      "Grâce à COLOC'ETU, j'ai trouvé ma colocataire idéale en moins d'une semaine ! L'application est intuitive et le matching était parfait. Je recommande à 100%.",
    rating: 5,
    avatar: "/african-woman-student-smiling.jpg",
    location: "Cotonou",
  },
  {
    name: "Jean-Paul M.",
    role: "Étudiant en Informatique",
    content:
      "Les paiements via Mobile Money sont super pratiques. Plus besoin de se déplacer pour payer le loyer, tout se fait depuis l'app ! Un vrai gain de temps.",
    rating: 5,
    avatar: "/african-man-student-glasses.jpg",
    location: "Abomey-Calavi",
  },
  {
    name: "Rachelle D.",
    role: "Étudiante en Droit",
    content:
      "Je recommande vivement ! J'ai économisé beaucoup d'argent sur les frais d'agence et j'ai trouvé un super coloc près de mon campus. Service excellent.",
    rating: 5,
    avatar: "/african-woman-professional-confident.jpg",
    location: "Porto-Novo",
  },
  {
    name: "David A.",
    role: "Étudiant en Commerce",
    content:
      "Application très bien pensée ! J'ai pu filtrer selon mes critères et trouver exactement ce que je cherchais. L'interface est moderne et facile à utiliser.",
    rating: 5,
    avatar: "/african-man-student-happy.jpg",
    location: "Parakou",
  },
  {
    name: "Fatima B.",
    role: "Étudiante en Sciences",
    content:
      "Enfin une solution adaptée aux étudiants béninois ! Plus de stress pour trouver un logement. Le système de vérification donne confiance.",
    rating: 5,
    avatar: "/african-woman-student-hijab.jpg",
    location: "Cotonou",
  },
  {
    name: "Samuel K.",
    role: "Étudiant en Architecture",
    content:
      "Le support client est réactif et l'équipe est à l'écoute. J'ai trouvé ma colocation en 3 jours seulement. Bravo pour cette innovation !",
    rating: 5,
    avatar: "/african-man-student-creative.jpg",
    location: "Abomey-Calavi",
  },
]

export function TestimonialsSection() {
  return (
    <section id="temoignages" className="py-20 bg-muted/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgb(23,238,255)]/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 space-y-4 animate-in fade-in slide-in-from-bottom duration-700">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            <span className="text-foreground">Ce que nos utilisateurs</span>{" "}
            <span className="bg-gradient-to-r from-[rgb(23,238,255)] to-[rgb(95,140,161)] bg-clip-text text-transparent">
              en pensent
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Découvrez les retours d'expérience de nos utilisateurs satisfaits qui ont transformé leur recherche de
            colocation avec COLOC'ETU.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={cn(
                "group relative p-6 rounded-xl border border-border/50",
                "bg-gradient-to-br from-background to-muted/30",
                "hover:border-[rgb(23,238,255)]/50 hover:shadow-lg hover:shadow-[rgb(23,238,255)]/10",
                "transition-all duration-500",
                "animate-in fade-in slide-in-from-bottom",
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Spotlight effect au hover */}
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-[rgb(23,238,255)]/10 via-transparent to-[rgb(95,140,161)]/10 rounded-xl" />
              </div>

              <div className="relative z-10">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-[rgb(23,238,255)] text-[rgb(23,238,255)] animate-in zoom-in duration-300"
                      style={{ animationDelay: `${index * 100 + i * 50}ms` }}
                    />
                  ))}
                </div>

                <p className="text-muted-foreground leading-relaxed mb-6 text-sm">"{testimonial.content}"</p>

                <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                  <div className="relative">
                    <Image
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.name}
                      width={48}
                      height={48}
                      className="rounded-full ring-2 ring-[rgb(23,238,255)]/20 group-hover:ring-[rgb(23,238,255)]/50 transition-all"
                    />
                    <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-[rgb(23,238,255)] rounded-full flex items-center justify-center">
                      <svg className="h-2.5 w-2.5 text-black" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                    <p className="text-xs text-[rgb(23,238,255)]">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 animate-in fade-in slide-in-from-bottom duration-700 delay-500">
          <p className="text-muted-foreground mb-4">Rejoignez des milliers d'étudiants satisfaits</p>
          <button
            onClick={() => {
              const element = document.getElementById("telecharger")
              element?.scrollIntoView({ behavior: "smooth" })
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-[rgb(23,238,255)] to-[rgb(95,140,161)] text-black font-semibold hover:opacity-90 transition-opacity"
          >
            Télécharger maintenant
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
