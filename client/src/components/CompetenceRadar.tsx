import type { Competence } from "@shared/schema";

interface CompetenceRadarProps {
  competences: Competence[];
}

export function CompetenceRadar({ competences }: CompetenceRadarProps) {
  const technicalCompetences = competences.filter((c) => c.type === "technical");
  const humanCompetences = competences.filter((c) => c.type === "human");

  const maxLevel = 5;

  return (
    <div className="grid md:grid-cols-2 gap-8" data-testid="competence-radar">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-primary" />
          Compétences Techniques
        </h3>
        <div className="space-y-3">
          {technicalCompetences.map((comp) => (
            <div key={comp.id} className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">{comp.name}</span>
                <span className="text-xs text-muted-foreground font-mono">{comp.levelLabel}</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full transition-all duration-500"
                  style={{ width: `${(comp.level / maxLevel) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-chart-2" />
          Compétences Humaines
        </h3>
        <div className="space-y-3">
          {humanCompetences.map((comp) => (
            <div key={comp.id} className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">{comp.name}</span>
                <span className="text-xs text-muted-foreground font-mono">{comp.levelLabel}</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-chart-2 to-chart-2/70 rounded-full transition-all duration-500"
                  style={{ width: `${(comp.level / maxLevel) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
