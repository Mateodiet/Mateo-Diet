import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SEO } from "@/components/SEO";
import type { Realisation } from "@shared/schema";

interface RealisationsProps {
  realisations: Realisation[];
  isLoading: boolean;
}

export function Realisations({ realisations, isLoading }: RealisationsProps) {
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="animate-pulse text-muted-foreground">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16" data-testid="page-realisations">
      <SEO 
        title="Réalisations"
        description="Mes 5 projets TENEXA : Tenex-Time (gestion RDV), Tenex-Place (réservation espaces), Tenex-eXiste (leasing IT), Tenex-Workforce (mise en relation), Tenex-Eyes (support à distance)."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Mes Réalisations
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvrez les projets significatifs que j'ai réalisés au cours de mon parcours académique et professionnel.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {realisations.map((real) => (
            <Link key={real.id} href={`/realisations/${real.id}`}>
              <Card
                className="p-6 hover-elevate transition-all cursor-pointer group h-full flex flex-col"
                data-testid={`card-realisation-${real.id}`}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 bg-muted rounded-xl flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
                    <span className="text-2xl">{real.icon}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-foreground text-lg group-hover:text-primary transition-colors">
                      {real.name}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground line-clamp-3 flex-1 mb-4">
                  {real.shortDescription}
                </p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {real.relatedCompetences.slice(0, 4).map((compId) => (
                    <Badge key={compId} variant="outline" className="text-xs">
                      {compId}
                    </Badge>
                  ))}
                  {real.relatedCompetences.length > 4 && (
                    <Badge variant="secondary" className="text-xs">
                      +{real.relatedCompetences.length - 4}
                    </Badge>
                  )}
                </div>

                <div className="flex items-center justify-end">
                  <span className="text-sm text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                    Voir le détail
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link href="/competences">
            <Button size="lg" variant="outline" data-testid="link-competences">
              Voir mes compétences
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
