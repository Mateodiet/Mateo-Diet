import { Link, useRoute } from "wouter";
import { ArrowLeft, ArrowRight, Info, Target, ListOrdered, Users, Trophy, Rocket, Eye, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { SEO } from "@/components/SEO";
import type { Realisation, Competence } from "@shared/schema";

interface RealisationDetailProps {
  realisations: Realisation[];
  competences: Competence[];
  isLoading: boolean;
}

export function RealisationDetail({ realisations, competences, isLoading }: RealisationDetailProps) {
  const [, params] = useRoute("/realisations/:id");
  const realisationId = params?.id;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="animate-pulse text-muted-foreground">Chargement...</div>
      </div>
    );
  }

  const realisation = realisations.find((r) => r.id === realisationId);

  if (!realisation) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-16">
        <h1 className="text-2xl font-bold text-foreground mb-4">Réalisation non trouvée</h1>
        <Link href="/realisations">
          <Button>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour aux réalisations
          </Button>
        </Link>
      </div>
    );
  }

  const relatedCompetences = competences.filter((c) =>
    realisation.relatedCompetences.includes(c.id)
  );

  const currentIndex = realisations.findIndex((r) => r.id === realisationId);
  const prevRealisation = currentIndex > 0 ? realisations[currentIndex - 1] : null;
  const nextRealisation = currentIndex < realisations.length - 1 ? realisations[currentIndex + 1] : null;

  const sections = [
    {
      id: "presentation",
      icon: Info,
      title: "Présentation",
      content: realisation.presentation,
    },
    {
      id: "objectives",
      icon: Target,
      title: "Objectifs, Contexte et Enjeux",
      content: realisation.objectives,
    },
    {
      id: "steps",
      icon: ListOrdered,
      title: "Les Étapes – Ce que j'ai fait",
      content: realisation.steps,
    },
    {
      id: "actors",
      icon: Users,
      title: "Les Acteurs – Interactions",
      content: realisation.actors,
    },
    {
      id: "results",
      icon: Trophy,
      title: "Les Résultats",
      content: realisation.results,
    },
    {
      id: "future",
      icon: Rocket,
      title: "Les Lendemains du Projet",
      content: realisation.future,
    },
    {
      id: "critical",
      icon: Eye,
      title: "Mon Regard Critique",
      content: realisation.criticalView,
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16" data-testid="page-realisation-detail">
      <SEO 
        title={realisation.name}
        description={realisation.shortDescription}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link href="/realisations">
            <Button variant="ghost" size="sm" data-testid="button-back-realisations">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour aux réalisations
            </Button>
          </Link>
        </div>

        <div className="flex items-start gap-6 mb-8">
          <div className="w-16 h-16 bg-muted rounded-xl flex items-center justify-center shrink-0">
            <span className="text-3xl">{realisation.icon}</span>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">{realisation.name}</h1>
            <p className="text-lg text-muted-foreground">{realisation.shortDescription}</p>
          </div>
        </div>

        <div className="space-y-6">
          {sections.map((section) => (
            <Card key={section.id} className="p-6" data-testid={`section-${section.id}`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <section.icon className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-lg font-semibold text-foreground">{section.title}</h2>
              </div>
              <div className="prose prose-sm dark:prose-invert max-w-none">
                {section.content ? (
                  section.content.split("\n\n").map((paragraph, i) => (
                    <p key={i} className="text-muted-foreground leading-relaxed mb-3 last:mb-0">
                      {paragraph}
                    </p>
                  ))
                ) : (
                  <p className="text-muted-foreground italic">Contenu à compléter...</p>
                )}
              </div>
            </Card>
          ))}
        </div>

        {relatedCompetences.length > 0 && (
          <>
            <Separator className="my-8" />
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-chart-2/10 rounded-lg flex items-center justify-center">
                  <Code className="h-5 w-5 text-chart-2" />
                </div>
                <h2 className="text-lg font-semibold text-foreground">Compétences associées</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {relatedCompetences.map((comp) => (
                  <Link key={comp.id} href={`/competences/${comp.id}`}>
                    <Card
                      className="p-4 hover-elevate transition-all cursor-pointer group"
                      data-testid={`link-competence-${comp.id}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
                          <span className="text-lg">{comp.icon}</span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-medium text-foreground truncate group-hover:text-primary transition-colors">
                            {comp.name}
                          </h3>
                          <div className="flex items-center gap-2">
                            <Badge
                              variant={comp.type === "technical" ? "default" : "secondary"}
                              className="text-xs"
                            >
                              {comp.type === "technical" ? "Technique" : "Humaine"}
                            </Badge>
                            <span className="text-xs text-muted-foreground">{comp.levelLabel}</span>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0 group-hover:text-primary transition-colors" />
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </>
        )}

        <div className="flex items-center justify-between mt-12 pt-6 border-t border-border">
          {prevRealisation ? (
            <Link href={`/realisations/${prevRealisation.id}`}>
              <Button variant="ghost" data-testid="button-prev-realisation">
                <ArrowLeft className="mr-2 h-4 w-4" />
                {prevRealisation.name}
              </Button>
            </Link>
          ) : (
            <div />
          )}
          {nextRealisation && (
            <Link href={`/realisations/${nextRealisation.id}`}>
              <Button variant="ghost" data-testid="button-next-realisation">
                {nextRealisation.name}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
