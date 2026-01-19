import { Link, useRoute } from "wouter";
import { ArrowLeft, ArrowRight, BookOpen, Lightbulb, TrendingUp, MessageSquare, FolderOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { SEO } from "@/components/SEO";
import type { Competence, Realisation } from "@shared/schema";

interface CompetenceDetailProps {
  competences: Competence[];
  realisations: Realisation[];
  isLoading: boolean;
}

export function CompetenceDetail({ competences, realisations, isLoading }: CompetenceDetailProps) {
  const [, params] = useRoute("/competences/:id");
  const competenceId = params?.id;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="animate-pulse text-muted-foreground">Chargement...</div>
      </div>
    );
  }

  const competence = competences.find((c) => c.id === competenceId);

  if (!competence) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-16">
        <h1 className="text-2xl font-bold text-foreground mb-4">Compétence non trouvée</h1>
        <Link href="/competences">
          <Button>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour aux compétences
          </Button>
        </Link>
      </div>
    );
  }

  const relatedRealisations = realisations.filter((r) =>
    competence.relatedRealisations.includes(r.id)
  );

  const currentIndex = competences.findIndex((c) => c.id === competenceId);
  const prevCompetence = currentIndex > 0 ? competences[currentIndex - 1] : null;
  const nextCompetence = currentIndex < competences.length - 1 ? competences[currentIndex + 1] : null;

  const sections = [
    {
      id: "definition",
      icon: BookOpen,
      title: "Ma Définition",
      content: competence.definition,
    },
    {
      id: "proof",
      icon: Lightbulb,
      title: "Mes Éléments de Preuve",
      content: competence.proofElements,
    },
    {
      id: "criticism",
      icon: MessageSquare,
      title: "Mon Autocritique",
      content: competence.selfCriticism,
    },
    {
      id: "evolution",
      icon: TrendingUp,
      title: "Mon Évolution",
      content: competence.evolution,
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16" data-testid="page-competence-detail">
      <SEO 
        title={competence.name}
        description={`${competence.name} - ${competence.levelLabel}. ${competence.definition.slice(0, 150)}...`}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link href="/competences">
            <Button variant="ghost" size="sm" data-testid="button-back-competences">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour aux compétences
            </Button>
          </Link>
        </div>

        <div className="flex items-start gap-6 mb-8">
          <div className="w-16 h-16 bg-muted rounded-xl flex items-center justify-center shrink-0">
            <span className="text-3xl">{competence.icon}</span>
          </div>
          <div>
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <h1 className="text-3xl font-bold text-foreground">{competence.name}</h1>
              <Badge variant={competence.type === "technical" ? "default" : "secondary"}>
                {competence.type === "technical" ? "Technique" : "Humaine"}
              </Badge>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-muted-foreground font-mono">{competence.levelLabel}</span>
              <div className="flex-1 max-w-32 h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full"
                  style={{ width: `${(competence.level / 5) * 100}%` }}
                />
              </div>
            </div>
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

        {relatedRealisations.length > 0 && (
          <>
            <Separator className="my-8" />
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-chart-3/10 rounded-lg flex items-center justify-center">
                  <FolderOpen className="h-5 w-5 text-chart-3" />
                </div>
                <h2 className="text-lg font-semibold text-foreground">Réalisations associées</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {relatedRealisations.map((real) => (
                  <Link key={real.id} href={`/realisations/${real.id}`}>
                    <Card
                      className="p-4 hover-elevate transition-all cursor-pointer group"
                      data-testid={`link-realisation-${real.id}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
                          <span className="text-lg">{real.icon}</span>
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-medium text-foreground truncate group-hover:text-primary transition-colors">
                            {real.name}
                          </h3>
                          <p className="text-sm text-muted-foreground truncate">
                            {real.shortDescription}
                          </p>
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
          {prevCompetence ? (
            <Link href={`/competences/${prevCompetence.id}`}>
              <Button variant="ghost" data-testid="button-prev-competence">
                <ArrowLeft className="mr-2 h-4 w-4" />
                {prevCompetence.name}
              </Button>
            </Link>
          ) : (
            <div />
          )}
          {nextCompetence && (
            <Link href={`/competences/${nextCompetence.id}`}>
              <Button variant="ghost" data-testid="button-next-competence">
                {nextCompetence.name}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
