import { useState } from "react";
import { Link } from "wouter";
import { Briefcase, GraduationCap, Award, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import type { Experience } from "@shared/schema";

interface TimelineProps {
  experiences: Experience[];
}

interface TimelineCardProps {
  exp: Experience;
  getIcon: (type: Experience["type"]) => JSX.Element;
  getTypeLabel: (type: Experience["type"]) => string;
  formatDate: (dateStr: string) => string;
}

function TimelineCard({ exp, getIcon, getTypeLabel, formatDate }: TimelineCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Card 
      className="p-4 hover-elevate transition-all duration-300 group"
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      <div className="flex items-start gap-4">
        {exp.website ? (
          <a
            href={exp.website}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0"
            data-testid={`link-experience-logo-${exp.id}`}
            onClick={(e) => e.stopPropagation()}
          >
            <Avatar className="h-12 w-12 border border-border group-hover:border-primary/30 transition-colors">
              <AvatarImage src={exp.logo} alt={exp.organization} />
              <AvatarFallback className="bg-muted text-muted-foreground text-xs">
                {exp.organization.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </a>
        ) : (
          <div className="shrink-0">
            <Avatar className="h-12 w-12 border border-border group-hover:border-primary/30 transition-colors">
              <AvatarImage src={exp.logo} alt={exp.organization} />
              <AvatarFallback className="bg-muted text-muted-foreground text-xs">
                {exp.organization.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </div>
        )}

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <Badge variant="secondary" className="text-xs">
              {getIcon(exp.type)}
              <span className="ml-1">{getTypeLabel(exp.type)}</span>
            </Badge>
            {exp.status && (
              <Badge variant="outline" className="text-xs">
                {exp.status}
              </Badge>
            )}
          </div>

          <h3 className={`font-semibold text-foreground ${isExpanded ? "" : "truncate"}`}>{exp.title}</h3>

          {exp.website ? (
            <a
              href={exp.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary hover:underline inline-flex items-center gap-1"
              data-testid={`link-experience-org-${exp.id}`}
              onClick={(e) => e.stopPropagation()}
            >
              {exp.organization}
              <ExternalLink className="h-3 w-3" />
            </a>
          ) : (
            <span className="text-sm text-muted-foreground">{exp.organization}</span>
          )}

          <p className="text-xs text-muted-foreground font-mono mt-1">
            {formatDate(exp.startDate)} — {exp.endDate ? formatDate(exp.endDate) : "Présent"}
          </p>

          <p className={`text-sm text-muted-foreground mt-3 transition-all duration-300 ${isExpanded ? "" : "line-clamp-3"}`}>
            {exp.description}
          </p>

          {(exp.relatedCompetences.length > 0 || exp.relatedRealisations.length > 0) && (
            <div className="flex flex-wrap gap-1 mt-3">
              {exp.relatedCompetences.slice(0, 3).map((compId) => (
                <Link key={compId} href={`/competences/${compId}`}>
                  <Badge variant="outline" className="text-xs cursor-pointer">
                    {compId}
                  </Badge>
                </Link>
              ))}
              {exp.relatedRealisations.slice(0, 2).map((realId) => (
                <Link key={realId} href={`/realisations/${realId}`}>
                  <Badge className="text-xs cursor-pointer">
                    {realId}
                  </Badge>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

export function Timeline({ experiences }: TimelineProps) {
  const sortedExperiences = [...experiences].sort((a, b) => {
    const dateA = new Date(a.endDate || a.startDate);
    const dateB = new Date(b.endDate || b.startDate);
    return dateB.getTime() - dateA.getTime();
  });

  const getIcon = (type: Experience["type"]) => {
    switch (type) {
      case "work":
        return <Briefcase className="h-4 w-4" />;
      case "education":
        return <GraduationCap className="h-4 w-4" />;
      case "certification":
        return <Award className="h-4 w-4" />;
    }
  };

  const getTypeLabel = (type: Experience["type"]) => {
    switch (type) {
      case "work":
        return "Expérience";
      case "education":
        return "Formation";
      case "certification":
        return "Certification";
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
  };

  return (
    <div className="relative" data-testid="timeline">
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-0.5" />

      <div className="space-y-8">
        {sortedExperiences.map((exp, index) => (
          <div
            key={exp.id}
            className={`relative flex flex-col md:flex-row gap-4 md:gap-8 ${
              index % 2 === 0 ? "md:flex-row-reverse" : ""
            }`}
          >
            <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-primary rounded-full border-4 border-background -translate-x-1.5 md:-translate-x-1.5 mt-6" />

            <div className={`flex-1 pl-10 md:pl-0 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
              <TimelineCard exp={exp} getIcon={getIcon} getTypeLabel={getTypeLabel} formatDate={formatDate} />
            </div>

            <div className="hidden md:block flex-1" />
          </div>
        ))}
      </div>
    </div>
  );
}
