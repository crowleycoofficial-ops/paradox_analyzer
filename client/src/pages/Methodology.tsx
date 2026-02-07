import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

/**
 * Detailed Methodology Page
 * Design Philosophy: Academic Elegance with Warm Tones
 */

export default function Methodology() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary/5 border-b border-border py-12">
        <div className="container">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            La Méthodologie Complète
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Un guide détaillé pour l'analyse rigoureuse des phénomènes paradoxaux et complexes.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-16 space-y-20">
        {/* Phase 1 */}
        <section className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg">
              1
            </div>
            <h2 className="text-4xl font-bold text-foreground">
              Identification et Caractérisation des Anomalies
            </h2>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-sm border border-border">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Cette phase initiale consiste à définir précisément le phénomène à étudier et à en identifier les aspects anormaux ou paradoxaux. Elle s'appuie sur une collecte exhaustive d'informations et une première classification.
            </p>

            <div className="space-y-4">
              <h3 className="font-bold text-foreground text-lg">Objectifs:</h3>
              <ul className="space-y-3 ml-4">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-muted-foreground">Définir le champ d'étude et les limites du phénomène.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-muted-foreground">Collecter toutes les données brutes disponibles (témoignages, rapports, mesures, etc.).</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-muted-foreground">Identifier les contradictions, incohérences ou comportements inexpliqués par les modèles existants.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-muted-foreground">Établir une liste catégorisée des observations.</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <h3 className="font-bold text-foreground text-lg mb-4">Méthodologie:</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-accent/5 rounded-lg p-4 border-l-4 border-accent">
                  <h4 className="font-semibold text-foreground mb-2">Collecte de données</h4>
                  <p className="text-sm text-muted-foreground">Utilisation de sources ouvertes, bases de données, témoignages, etc.</p>
                </div>
                <div className="bg-accent/5 rounded-lg p-4 border-l-4 border-accent">
                  <h4 className="font-semibold text-foreground mb-2">Analyse qualitative</h4>
                  <p className="text-sm text-muted-foreground">Regroupement des informations par thèmes, chronologie, ou typologie.</p>
                </div>
                <div className="bg-accent/5 rounded-lg p-4 border-l-4 border-accent">
                  <h4 className="font-semibold text-foreground mb-2">Première catégorisation</h4>
                  <p className="text-sm text-muted-foreground">Création de catégories descriptives pour organiser les données.</p>
                </div>
                <div className="bg-accent/5 rounded-lg p-4 border-l-4 border-accent">
                  <h4 className="font-semibold text-foreground mb-2">Identification des patterns</h4>
                  <p className="text-sm text-muted-foreground">Détection des contradictions et des anomalies clés.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Phase 2 */}
        <section className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg">
              2
            </div>
            <h2 className="text-4xl font-bold text-foreground">
              Formalisation Axiomatique et Logique Paraconsistante
            </h2>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-sm border border-border">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Une fois les anomalies caractérisées, cette phase vise à les traduire dans un système formel capable de gérer les contradictions inhérentes sans invalider l'ensemble du système d'analyse. La logique paraconsistante est ici un outil central.
            </p>

            <div className="space-y-4">
              <h3 className="font-bold text-foreground text-lg">Objectifs:</h3>
              <ul className="space-y-3 ml-4">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-muted-foreground">Développer un ensemble d'axiomes décrivant les propriétés fondamentales du phénomène.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-muted-foreground">Appliquer la logique paraconsistante pour modéliser les situations où des propositions et leurs négations peuvent coexister.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-muted-foreground">Définir des opérateurs logiques spécifiques pour représenter les interactions paradoxales.</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-6 border-t border-border bg-primary/5 rounded-lg p-4">
              <p className="text-sm text-foreground font-semibold mb-2">Concept Clé: Logique Paraconsistante</p>
              <p className="text-sm text-muted-foreground">
                La logique paraconsistante est un système logique qui tolère les contradictions sans entraîner une "explosion logique" (où toute proposition devient vraie). Elle permet de modéliser des phénomènes où P et ¬P peuvent coexister dans un état superposé, ce qui est crucial pour analyser les anomalies.
              </p>
            </div>
          </div>
        </section>

        {/* Phase 3 */}
        <section className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg">
              3
            </div>
            <h2 className="text-4xl font-bold text-foreground">
              Modélisation Mathématique et Physique Spéculative
            </h2>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-sm border border-border">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Cette phase se concentre sur la traduction des axiomes et des observations en modèles mathématiques et, si nécessaire, en cadres de physique spéculative. Elle cherche à quantifier les phénomènes et à proposer des mécanismes sous-jacents.
            </p>

            <div className="space-y-4">
              <h3 className="font-bold text-foreground text-lg">Objectifs:</h3>
              <ul className="space-y-3 ml-4">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-muted-foreground">Développer des équations dynamiques pour décrire l'évolution du phénomène.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-muted-foreground">Intégrer des concepts de physique avancée ou spéculative.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-muted-foreground">Quantifier les paramètres clés et les signatures prédictives.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-muted-foreground">Analyser les données existantes avec des outils statistiques avancés.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Phase 4 */}
        <section className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg">
              4
            </div>
            <h2 className="text-4xl font-bold text-foreground">
              Interprétation, Falsifiabilité et Implications
            </h2>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-sm border border-border">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              La dernière phase consiste à interpréter les résultats des modélisations, à évaluer la falsifiabilité du cadre théorique, et à en tirer des implications pratiques ou conceptuelles.
            </p>

            <div className="space-y-4">
              <h3 className="font-bold text-foreground text-lg">Objectifs:</h3>
              <ul className="space-y-3 ml-4">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-muted-foreground">Interpréter les résultats des modèles mathématiques et physiques.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-muted-foreground">Établir des critères de falsifiabilité pour le cadre théorique.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-muted-foreground">Analyser le rôle de l'observateur et de l'IA dans la perception.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span className="text-muted-foreground">Discuter des implications éthiques, philosophiques ou stratégiques.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Key Principles */}
        <section className="space-y-6 py-12 border-t border-border">
          <h2 className="text-4xl font-bold text-foreground">Principes Fondamentaux</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-primary/5 rounded-lg p-6 border-l-4 border-primary">
              <h3 className="font-bold text-foreground mb-3">Rigueur Intellectuelle</h3>
              <p className="text-muted-foreground text-sm">
                Chaque assertion doit s'appuyer sur des théorèmes, des définitions ou des calculs explicites. Pas de raccourcis logiques.
              </p>
            </div>

            <div className="bg-accent/5 rounded-lg p-6 border-l-4 border-accent">
              <h3 className="font-bold text-foreground mb-3">Gestion des Contradictions</h3>
              <p className="text-muted-foreground text-sm">
                La logique paraconsistante permet de modéliser les contradictions sans invalider le système global.
              </p>
            </div>

            <div className="bg-primary/5 rounded-lg p-6 border-l-4 border-primary">
              <h3 className="font-bold text-foreground mb-3">Intégration Multidisciplinaire</h3>
              <p className="text-muted-foreground text-sm">
                Fusion de mathématiques, physique, logique formelle et analyse systémique pour une compréhension holistique.
              </p>
            </div>

            <div className="bg-accent/5 rounded-lg p-6 border-l-4 border-accent">
              <h3 className="font-bold text-foreground mb-3">Falsifiabilité</h3>
              <p className="text-muted-foreground text-sm">
                Le cadre doit proposer des tests empiriques concrets qui pourraient réfuter les hypothèses.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 text-center space-y-6 bg-secondary/5 rounded-lg p-8">
          <h2 className="text-3xl font-bold text-foreground">
            Commencer Votre Analyse
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Téléchargez le guide complet et les modèles pour appliquer cette méthodologie à vos propres recherches.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
              Télécharger le Guide <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="border-t border-border bg-white py-12 mt-20">
        <div className="container text-center text-sm text-muted-foreground">
          <p>© 2026 Paradox Analyzer. Méthodologie pour l'analyse des phénomènes paradoxaux.</p>
        </div>
      </footer>
    </div>
  );
}
