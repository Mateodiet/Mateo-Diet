import { useState, useEffect } from "react";
import { Link, useSearch } from "wouter";
import { ArrowRight, Code, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CompetenceRadar } from "@/components/CompetenceRadar";
import { SEO } from "@/components/SEO";
import type { Competence } from "@shared/schema";

interface CompetencesProps {
  competences: Competence[];
  isLoading: boolean;
}

export function Competences({ competences, isLoading }: CompetencesProps) {
  const searchString = useSearch();
  const params = new URLSearchParams(searchString);
  const tabParam = params.get("tab");
  const initialTab = tabParam === "technical" || tabParam === "human" ? tabParam : "all";
  const [activeTab, setActiveTab] = useState(initialTab);
  
  useEffect(() => {
    const newTab = tabParam === "technical" || tabParam === "human" ? tabParam : "all";
    setActiveTab(newTab);
  }, [tabParam]);
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="animate-pulse text-muted-foreground">Chargement...</div>
      </div>
    );
  }

  const technicalCompetences = competences.filter((c) => c.type === "technical");
  const humanCompetences = competences.filter((c) => c.type === "human");

  const CompetenceCard = ({ competence }: { competence: Competence }) => (
    <Link href={`/competences/${competence.id}`}>
      <Card
        className="p-4 hover-elevate transition-all cursor-pointer group h-full"
        data-testid={`card-competence-${competence.id}`}
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
            <span className="text-xl">{competence.icon}</span>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
              {competence.name}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <Badge
                variant={competence.type === "technical" ? "default" : "secondary"}
                className="text-xs"
              >
                {competence.type === "technical" ? "Technique" : "Humaine"}
              </Badge>
              <span className="text-xs text-muted-foreground font-mono">
                {competence.levelLabel}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
              {competence.definition.slice(0, 100)}...
            </p>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex flex-wrap gap-1">
            {competence.relatedRealisations.slice(0, 2).map((realId) => (
              <Badge key={realId} variant="outline" className="text-xs">
                {realId}
              </Badge>
            ))}
          </div>
          <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
        </div>
      </Card>
    </Link>
  );

  return (
    <div className="min-h-screen pt-24 pb-16" data-testid="page-competences">
      <SEO 
        title="Compétences"
        description="Découvrez mes 10 compétences : JavaScript, React, Node.js, Docker, Gestion de projet, Relation client et plus. Compétences techniques et humaines développées chez TENEXA."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Mes Compétences
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Un aperçu synthétique de mes compétences techniques et humaines, acquises au fil de mon parcours.
          </p>
        </div>

        <Card className="p-6 sm:p-8 mb-12">
          <h2 className="text-xl font-semibold text-foreground mb-6 text-center">
            Vue comparative des compétences
          </h2>
          <CompetenceRadar competences={competences} />
        </Card>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList>
              <TabsTrigger value="all" data-testid="tab-all">
                Toutes ({competences.length})
              </TabsTrigger>
              <TabsTrigger value="technical" data-testid="tab-technical">
                <Code className="h-4 w-4 mr-1" />
                Techniques ({technicalCompetences.length})
              </TabsTrigger>
              <TabsTrigger value="human" data-testid="tab-human">
                <Users className="h-4 w-4 mr-1" />
                Humaines ({humanCompetences.length})
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="all">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {competences.map((comp) => (
                <CompetenceCard key={comp.id} competence={comp} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="technical">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {technicalCompetences.map((comp) => (
                <CompetenceCard key={comp.id} competence={comp} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="human">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {humanCompetences.map((comp) => (
                <CompetenceCard key={comp.id} competence={comp} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <div className="mt-12 flex justify-center">
          <Link href="/realisations">
            <Button size="lg" data-testid="link-realisations">
              Voir mes réalisations
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
