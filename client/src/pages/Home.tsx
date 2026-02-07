import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

/**
 * Design Philosophy: Academic Elegance with Warm Tones
 * - Palette: Terracotta (#c17a5e), Deep Blue (#3d5a80), Sage Green (#6b8e7f), Cream (#faf8f3)
 * - Typography: Merriweather for headings, Source Sans Pro for body
 * - Layout: Centered max-width 900px, generous vertical spacing
 * - Interactions: Smooth transitions, subtle hover effects
 */

export default function Home() {
  const [expandedPhase, setExpandedPhase] = useState<number | null>(null);

  const phases = [
    {
      id: 1,
      title: "Identification et Caractérisation des Anomalies",
      description: "Définition précise du phénomène et collecte exhaustive de données brutes.",
      image: "https://private-us-east-1.manuscdn.com/sessionFile/7KFKpMCzJcTMqhFjtRX7X1/sandbox/xljUkRQ8OnG8l2ugGe3JaZ-img-2_1770464741000_na1fn_cGhhc2UtMS1pbGx1c3RyYXRpb24.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvN0tGS3BNQ3pKY1RNcWhGanRSWDdYMS9zYW5kYm94L3hsalVrUlE4T25HOGwydWdHZTNKYVotaW1nLTJfMTc3MDQ2NDc0MTAwMF9uYTFmbl9jR2hoYzJVdE1TMXBiR3gxYzNSeVlYUnBiMjQucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=V9fDwdyoJo8Gq4Vizh1-tV0nvwT9SJ7Ew4yXVkN2OXuOO07ZQLZChrVa0victpkwb1OQM6r2x44eX5ttIsB13bq~Vg3OBDy7raIGo3gB3th986hUPCa1JFzchj1UNKQAlZx3bcmaAbOZ-zlytp6HOpVNo7ThWesAMU0pef7fY5w4V8iIRn8sJgfA1x7AUz1k-hEqmhfXuWhrJMTT7ZU-OvWVHgvLXzZMDG4n3a5ce7Booc4NTu-VRwiYt-q3HMo~SY65lse-aJux2i66iwSEoV8RS7T513McVtLMrU5yruWxIjmzNgs9KcLkamcp5pnqyVFTFlye37bqR2i-~iBorA__",
      details: [
        "Collecte de données brutes (témoignages, rapports, mesures)",
        "Analyse qualitative et regroupement par thèmes",
        "Première catégorisation des observations",
        "Identification des contradictions et incohérences"
      ]
    },
    {
      id: 2,
      title: "Formalisation Axiomatique et Logique Paraconsistante",
      description: "Traduction des anomalies dans un système formel capable de gérer les contradictions.",
      image: "https://private-us-east-1.manuscdn.com/sessionFile/7KFKpMCzJcTMqhFjtRX7X1/sandbox/xljUkRQ8OnG8l2ugGe3JaZ-img-3_1770464740000_na1fn_cGhhc2UtMi1pbGx1c3RyYXRpb24.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvN0tGS3BNQ3pKY1RNcWhGanRSWDdYMS9zYW5kYm94L3hsalVrUlE4T25HOGwydWdHZTNKYVotaW1nLTNfMTc3MDQ2NDc0MDAwMF9uYTFmbl9jR2hoYzJVdE1pMXBiR3gxYzNSeVlYUnBiMjQucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=JbWmJq7bzxBDCoh2ggPJCQy5Ty6zbc-qHDq0Ki6rQRvM4dAEk29EVAMMRoo9vvmmSYInHfX4z3I2Zaaltj7QkKXxlUhVZ7tVQIjiYcsxXy0L25ecqfXiE4TCKX8x0EJweU6pKVGDdeEXxEljYVnujefVPcvRaUv~AX-jcOpvezi9Hw95GAyz8nalYjsbCVVVI2pA7F8XL86-WYi5iCHsYJL-urZQAKwW3K9sEmuHTAnL2izWtf8miUsltpTkzbQAflrqnUMvT71VW4oq0PxxBtRVY0YeO22DVdhulUc3TDtCQp1Exzlj3htMT4saBnDKJrL3towBnOHZXtO4i4STIw__",
      details: [
        "Développement d'axiomes décrivant les propriétés fondamentales",
        "Application de la logique paraconsistante",
        "Définition d'opérateurs logiques spécifiques (ex: ⊗)",
        "Construction d'un modèle logique formel"
      ]
    },
    {
      id: 3,
      title: "Modélisation Mathématique et Physique Spéculative",
      description: "Traduction des axiomes en modèles mathématiques et cadres de physique spéculative.",
      image: "https://private-us-east-1.manuscdn.com/sessionFile/7KFKpMCzJcTMqhFjtRX7X1/sandbox/xljUkRQ8OnG8l2ugGe3JaZ-img-4_1770464743000_na1fn_cGhhc2UtMy1pbGx1c3RyYXRpb24.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvN0tGS3BNQ3pKY1RNcWhGanRSWDdYMS9zYW5kYm94L3hsalVrUlE4T25HOGwydWdHZTNKYVotaW1nLTRfMTc3MDQ2NDc0MzAwMF9uYTFmbl9jR2hoYzJVdE15MXBiR3gxYzNSeVlYUnBiMjQucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=ANwSAb7ymz~568d0OTOgPGkGOwqF2aG-l~RUUwbOCVDsgYqX1PKNkWFSXr0jdV4WpvvsJGTA7OoGJg9ECwuJPBDDe2DSZiS13w4AKpDKslNNvzBwXBUXs9J3K5H6TgUyLgb23ewTPHISp2TrJZtz0-IrTaqTOigjMN8~-K2GxOSggkMgzjQ49gNqfaVJJWHMpbBb1dBKOjXp5fFIXUy-jbZJahk6AQc72HPo6tlKtIci9wvsdQp9tFi3iV8JwOCOqhdhmMX5ZVPR4qgMwFYSBCjb6lwY76M-o9ZNrG-Hg2wR-dzjksZlkkmdLw4niwKQTQaFkY-qVn3jO4Y0s8piQA__",
      details: [
        "Développement d'équations dynamiques",
        "Intégration de concepts de physique avancée",
        "Quantification des paramètres clés",
        "Analyse de données avec outils statistiques avancés"
      ]
    },
    {
      id: 4,
      title: "Interprétation, Falsifiabilité et Implications",
      description: "Interprétation des résultats, évaluation de la falsifiabilité et implications pratiques.",
      image: "https://private-us-east-1.manuscdn.com/sessionFile/7KFKpMCzJcTMqhFjtRX7X1/sandbox/xljUkRQ8OnG8l2ugGe3JaZ-img-5_1770464743000_na1fn_cGhhc2UtNC1pbGx1c3RyYXRpb24.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvN0tGS3BNQ3pKY1RNcWhGanRSWDdYMS9zYW5kYm94L3hsalVrUlE4T25HOGwydWdHZTNKYVotaW1nLTVfMTc3MDQ2NDc0MzAwMF9uYTFmbl9jR2hoYzJVdE5DMXBiR3gxYzNSeVlYUnBiMjQucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=lC30Q~gownsDhqzlXcZTNv0H30alWVTle1TAUvyxslCrjy6VNJhPszlxG1f~aLwt~ESrF38BVO38gsW3Bj-lhVNaJpZxTu9ci6cm8-JRmTowKuTvwW1slJzYYUSE4Wr3b~nz-ZcVl5eyMUeEXxEljYVnujefVPcvRaUv~AX-jcOpvezi9Hw95GAyz8nalYjsbCVVVI2pA7F8XL86-WYi5iCHsYJL-urZQAKwW3K9sEmuHTAnL2izWtf8miUsltpTkzbQAflrqnUMvT71VW4oq0PxxBtRVY0YeO22DVdhulUc3TDtCQp1Exzlj3htMT4saBnDKJrL3towBnOHZXtO4i4STIw__",
      details: [
        "Synthèse narrative des découvertes",
        "Définition de tests empiriques",
        "Réflexion critique sur les limites du modèle",
        "Discussion des implications éthiques et philosophiques"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-bold text-sm">PA</span>
            </div>
            <h1 className="text-lg font-bold text-foreground">Paradox Analyzer</h1>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#methodology" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Méthodologie
            </a>
            <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              À propos
            </a>
            <Button variant="default" size="sm" className="bg-primary hover:bg-primary/90">
              Commencer
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                Analyser les <span className="text-primary">Paradoxes</span>
              </h1>
              <p className="subtitle">
                Une méthodologie rigoureuse pour modéliser les phénomènes complexes et paradoxaux à travers la logique paraconsistante et la modélisation mathématique.
              </p>
              <div className="flex gap-4 pt-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                  Explorer le Workflow
                </Button>
                <Button size="lg" variant="outline" className="border-border text-foreground hover:bg-secondary">
                  En Savoir Plus
                </Button>
              </div>
            </div>
            <div className="hidden md:block">
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/7KFKpMCzJcTMqhFjtRX7X1/sandbox/xljUkRQ8OnG8l2ugGe3JaZ-img-1_1770464754000_na1fn_aGVyby1wYXJhZG94.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvN0tGS3BNQ3pKY1RNcWhGanRSWDdYMS9zYW5kYm94L3hsalVrUlE4T25HOGwydWdHZTNKYVotaW1nLTFfMTc3MDQ2NDc1NDAwMF9uYTFmbl9hR1Z5Ynkxd1lYSmhaRzk0LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=E3GkFdKJuVb5gijgcuAe30jBzXb0rziTZWwBtAAzMhlfjxjF~3isdDv9M1-~pgXh0gBkdEAd2-sS~0~wm9F4IgACll9RzbuVlwhNnxMArvbMRJDcae2rm3bb4GaTqb5WeVEAtwhReRkRnxoY2s3AUfJ9-TLGZWsR03NN524egT6EiZSQHsHEdefjIVxJ5uy0KPoeSvScIFp3YEkRnJ0Y1kaGwI0il357dr0wvPstv4yuK-SwVs5XjgZJ5zeofD8mx-sMxY0UKybIjkFt4r3bJZ67hQFIrdbmwb7laRc0NkPGpmFXNdu6hcDh2BnfYQVcSyiPCqcrzcNdB5nHRmboXQ__"
                alt="Paradox Analysis"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section id="methodology" className="py-20 md:py-32 bg-secondary/10">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Le Workflow en 4 Phases
            </h2>
            <p className="subtitle max-w-2xl mx-auto">
              Une approche structurée pour transformer les anomalies complexes en modèles mathématiques rigoureux.
            </p>
          </div>

          <div className="space-y-6">
            {phases.map((phase) => (
              <div
                key={phase.id}
                className="phase-card cursor-pointer"
                onClick={() => setExpandedPhase(expandedPhase === phase.id ? null : phase.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                        {phase.id}
                      </div>
                      <h3 className="text-2xl font-bold text-foreground">{phase.title}</h3>
                    </div>
                    <p className="text-muted-foreground ml-14">{phase.description}</p>
                  </div>
                  <ChevronDown
                    className={`w-6 h-6 text-primary transition-transform duration-300 flex-shrink-0 ml-4 ${
                      expandedPhase === phase.id ? "rotate-180" : ""
                    }`}
                  />
                </div>

                {expandedPhase === phase.id && (
                  <div className="mt-6 ml-14 space-y-4 animate-in fade-in duration-300">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <h4 className="font-semibold text-foreground">Détails:</h4>
                        <ul className="space-y-2">
                          {phase.details.map((detail, idx) => (
                            <li key={idx} className="flex gap-3 text-sm text-muted-foreground">
                              <span className="text-primary font-bold">•</span>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-lg overflow-hidden shadow-md">
                        <img src={phase.image} alt={phase.title} className="w-full h-auto" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-32">
        <div className="container">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              À propos de cette Méthodologie
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Le <span className="accent-text font-semibold">Workflow d'Analyse des Phénomènes Paradoxaux</span> est un cadre complet pour aborder des phénomènes complexes qui défient les paradigmes conventionnels. Inspiré par le Cadre Mathématique AP (Anomalies Paradoxales), cette méthodologie intègre la logique paraconsistante, la modélisation mathématique rigoureuse, et une perspective critique pour décrypter des réalités qui échappent aux analyses traditionnelles.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Cette approche est conçue pour <span className="accent-text font-semibold">"l'Artisan"</span> – le chercheur indépendant armé de rigueur intellectuelle, de curiosité insatiable, et d'outils mathématiques avancés. Elle permet de transformer des observations fragmentées en modèles cohérents, tout en maintenant la capacité à gérer les contradictions inhérentes aux phénomènes réels.
            </p>
            <div className="bg-primary/10 border-l-4 border-primary rounded-lg p-6 mt-8">
              <p className="text-foreground font-semibold mb-2">Principes Fondamentaux:</p>
              <ul className="space-y-2 text-muted-foreground">
                <li>✓ Rigueur mathématique et logique formelle</li>
                <li>✓ Acceptation des contradictions via la logique paraconsistante</li>
                <li>✓ Intégration de données quantitatives et qualitatives</li>
                <li>✓ Falsifiabilité et testabilité empirique</li>
                <li>✓ Réflexion critique sur les limites et les biais</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-primary text-white">
        <div className="container text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold">
            Prêt à Analyser les Paradoxes?
          </h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Téléchargez le guide complet du workflow et commencez votre exploration des phénomènes complexes.
          </p>
          <Button
            size="lg"
            className="bg-white text-primary hover:bg-gray-100 mt-4"
          >
            Télécharger le Guide Complet
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-white py-12">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-foreground mb-4">Paradox Analyzer</h3>
              <p className="text-sm text-muted-foreground">
                Méthodologie pour l'analyse des phénomènes paradoxaux et complexes.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Navigation</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#methodology" className="hover:text-foreground transition-colors">Méthodologie</a></li>
                <li><a href="#about" className="hover:text-foreground transition-colors">À propos</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Ressources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>© 2026 Paradox Analyzer. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
