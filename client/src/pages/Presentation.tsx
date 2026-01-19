import { Link } from "wouter";
import { ArrowRight, Heart, Target, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { SEO } from "@/components/SEO";
import type { PortfolioData } from "@shared/schema";

interface PresentationProps {
  data: PortfolioData | null;
  isLoading: boolean;
}

export function Presentation({ data, isLoading }: PresentationProps) {
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="animate-pulse text-muted-foreground">Chargement...</div>
      </div>
    );
  }

  const profile = data?.profile;
  const presentation = data?.presentation;

  const sections = [
    {
      id: "values",
      icon: Heart,
      title: "Mes Valeurs",
      content: presentation?.values,
      color: "text-red-500",
      bgColor: "bg-red-500/10",
    },
    {
      id: "project",
      icon: Target,
      title: "Mon Projet Professionnel",
      content: presentation?.professionalProject,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      id: "qualities",
      icon: Sparkles,
      title: "Mes Qualités Humaines",
      content: presentation?.humanQualities,
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
    },
    {
      id: "interests",
      icon: Star,
      title: "Mes Centres d'Intérêt",
      content: presentation?.interests,
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16" data-testid="page-presentation">
      <SEO 
        title="À propos"
        description="Découvrez le profil de Mateo DIET : mes valeurs (écoute, transparence, entraide), mon projet professionnel vers le management technique, et mes qualités humaines."
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Avatar className="h-24 w-24 mx-auto mb-6 border-4 border-primary/20">
            <AvatarImage src={profile?.photo} alt={profile?.firstName} />
            <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">
              {profile?.firstName?.[0]}{profile?.lastName?.[0]}
            </AvatarFallback>
          </Avatar>

          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            À propos de moi
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvrez qui je suis, mes valeurs, mon projet professionnel et ce qui me passionne.
          </p>
        </div>

        <div className="space-y-8">
          {sections.map((section, index) => (
            <div key={section.id}>
              <Card className="p-6 sm:p-8" data-testid={`section-${section.id}`}>
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 ${section.bgColor} rounded-lg flex items-center justify-center shrink-0`}>
                    <section.icon className={`h-6 w-6 ${section.color}`} />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-foreground mb-4">{section.title}</h2>
                    <div className="prose prose-sm dark:prose-invert max-w-none">
                      {section.content ? (
                        section.content.split("\n\n").map((paragraph, i) => (
                          <p key={i} className="text-muted-foreground leading-relaxed mb-3 last:mb-0">
                            {paragraph}
                          </p>
                        ))
                      ) : (
                        <p className="text-muted-foreground italic">
                          Contenu à compléter...
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
              {index < sections.length - 1 && <Separator className="my-4" />}
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Link href="/competences">
            <Button size="lg" data-testid="link-competences">
              Voir mes compétences
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link href="/realisations">
            <Button variant="outline" size="lg" data-testid="link-realisations">
              Découvrir mes réalisations
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
