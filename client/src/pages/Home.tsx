import { Link } from "wouter";
import { ArrowRight, Code, Users, FolderOpen, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { TypewriterText } from "@/components/TypewriterText";
import { SEO } from "@/components/SEO";
import type { PortfolioData } from "@shared/schema";

interface HomeProps {
  data: PortfolioData | null;
  isLoading: boolean;
}

export function Home({ data, isLoading }: HomeProps) {
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Chargement...</div>
      </div>
    );
  }

  const profile = data?.profile;
  const competences = data?.competences || [];
  const realisations = data?.realisations || [];
  const experiences = data?.experiences || [];

  const technicalCount = competences.filter((c) => c.type === "technical").length;
  const humanCount = competences.filter((c) => c.type === "human").length;

  return (
    <div className="min-h-screen" data-testid="page-home">
      <SEO 
        title="Accueil"
        description="Portfolio de Mateo DIET, développeur fullstack chez TENEXA. Découvrez mes compétences en JavaScript, React, Node.js et mes réalisations innovantes."
      />
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-chart-2/5" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-8">
            <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-primary/20 shadow-xl group cursor-pointer">
              <img 
                src="/photo-mateo.png" 
                alt={profile?.firstName}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            {profile?.firstName} <span className="text-primary">{profile?.lastName}</span>
          </h1>

          <div className="h-12 mb-6">
            <TypewriterText
              texts={[
                profile?.title || "Expert en Ingénierie Logicielle",
                "Développeur Full Stack",
                "Passionné par l'innovation",
              ]}
              className="text-xl sm:text-2xl text-muted-foreground font-mono"
            />
          </div>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Découvrez mon parcours, mes compétences et mes réalisations dans le domaine de l'ingénierie logicielle.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/presentation">
              <Button size="lg" data-testid="button-discover">
                Découvrir mon profil
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg" data-testid="button-contact-hero">
                Me contacter
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/competences?tab=technical">
              <Card className="p-6 text-center hover-elevate transition-all cursor-pointer" data-testid="stat-card-technical">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">{technicalCount}</div>
                <div className="text-sm text-muted-foreground">Compétences techniques</div>
              </Card>
            </Link>

            <Link href="/competences?tab=human">
              <Card className="p-6 text-center hover-elevate transition-all cursor-pointer" data-testid="stat-card-human">
                <div className="w-12 h-12 bg-chart-2/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-chart-2" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">{humanCount}</div>
                <div className="text-sm text-muted-foreground">Compétences humaines</div>
              </Card>
            </Link>

            <Link href="/realisations">
              <Card className="p-6 text-center hover-elevate transition-all cursor-pointer" data-testid="stat-card-realisations">
                <div className="w-12 h-12 bg-chart-3/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <FolderOpen className="h-6 w-6 text-chart-3" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">{realisations.length}</div>
                <div className="text-sm text-muted-foreground">Réalisations</div>
              </Card>
            </Link>

            <Link href="/parcours">
              <Card className="p-6 text-center hover-elevate transition-all cursor-pointer" data-testid="stat-card-experiences">
                <div className="w-12 h-12 bg-chart-4/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-6 w-6 text-chart-4" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">{experiences.length}</div>
                <div className="text-sm text-muted-foreground">Expériences</div>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Mes Compétences</h2>
              <p className="text-muted-foreground mt-1">Un aperçu de mon expertise</p>
            </div>
            <Link href="/competences">
              <Button variant="ghost" data-testid="link-all-competences">
                Voir toutes
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {competences.slice(0, 8).map((comp) => (
              <Link key={comp.id} href={`/competences/${comp.id}`}>
                <Card
                  className="p-4 hover-elevate transition-all cursor-pointer group"
                  data-testid={`card-competence-${comp.id}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
                      <span className="text-lg">{comp.icon}</span>
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-medium text-foreground truncate">{comp.name}</h3>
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
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Mes Réalisations</h2>
              <p className="text-muted-foreground mt-1">Projets et travaux significatifs</p>
            </div>
            <Link href="/realisations">
              <Button variant="ghost" data-testid="link-all-realisations">
                Voir toutes
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {realisations.slice(0, 3).map((real) => (
              <Link key={real.id} href={`/realisations/${real.id}`}>
                <Card
                  className="p-6 hover-elevate transition-all cursor-pointer group h-full"
                  data-testid={`card-realisation-${real.id}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-muted rounded-lg flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
                      <span className="text-2xl">{real.icon}</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {real.name}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {real.shortDescription}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-4">
                    {real.relatedCompetences.slice(0, 3).map((compId) => (
                      <Badge key={compId} variant="outline" className="text-xs">
                        {compId}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
            Intéressé par mon profil ?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            N'hésitez pas à me contacter pour discuter de vos projets ou opportunités.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" data-testid="button-contact-cta">
                Me contacter
              </Button>
            </Link>
            <Link href="/parcours">
              <Button variant="outline" size="lg" data-testid="button-parcours-cta">
                Voir mon parcours
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
