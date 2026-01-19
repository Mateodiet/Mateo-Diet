import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Timeline } from "@/components/Timeline";
import { SEO } from "@/components/SEO";
import type { Experience } from "@shared/schema";

interface ParcoursProps {
  experiences: Experience[];
  isLoading: boolean;
}

export function Parcours({ experiences, isLoading }: ParcoursProps) {
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="animate-pulse text-muted-foreground">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16" data-testid="page-parcours">
      <SEO 
        title="Parcours"
        description="Mon parcours professionnel et académique : CDI chez TENEXA, alternance iSCOD, bootcamp Le Wagon, formation en ingénierie logicielle."
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Mon Parcours
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvrez mon cheminement académique et professionnel, présenté de manière chronologique.
          </p>
        </div>

        <Timeline experiences={experiences} />

        <div className="mt-16 flex flex-wrap justify-center gap-4">
          <Link href="/competences">
            <Button size="lg" data-testid="link-competences">
              Voir mes compétences
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link href="/realisations">
            <Button variant="outline" size="lg" data-testid="link-realisations">
              Voir mes réalisations
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
