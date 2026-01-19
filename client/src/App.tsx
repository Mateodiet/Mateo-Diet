import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Home } from "@/pages/Home";
import { Presentation } from "@/pages/Presentation";
import { Competences } from "@/pages/Competences";
import { CompetenceDetail } from "@/pages/CompetenceDetail";
import { Realisations } from "@/pages/Realisations";
import { RealisationDetail } from "@/pages/RealisationDetail";
import { Parcours } from "@/pages/Parcours";
import { Contact } from "@/pages/Contact";
import NotFound from "@/pages/not-found";
import type { PortfolioData } from "@shared/schema";

function Router() {
  const { data, isLoading } = useQuery<PortfolioData>({
    queryKey: ["/api/portfolio"],
  });

  return (
    <>
      <Navigation profile={data?.profile || null} />
      <main className="min-h-screen">
        <Switch>
          <Route path="/">
            <Home data={data || null} isLoading={isLoading} />
          </Route>
          <Route path="/presentation">
            <Presentation data={data || null} isLoading={isLoading} />
          </Route>
          <Route path="/competences">
            <Competences competences={data?.competences || []} isLoading={isLoading} />
          </Route>
          <Route path="/competences/:id">
            <CompetenceDetail
              competences={data?.competences || []}
              realisations={data?.realisations || []}
              isLoading={isLoading}
            />
          </Route>
          <Route path="/realisations">
            <Realisations realisations={data?.realisations || []} isLoading={isLoading} />
          </Route>
          <Route path="/realisations/:id">
            <RealisationDetail
              realisations={data?.realisations || []}
              competences={data?.competences || []}
              isLoading={isLoading}
            />
          </Route>
          <Route path="/parcours">
            <Parcours experiences={data?.experiences || []} isLoading={isLoading} />
          </Route>
          <Route path="/contact">
            <Contact profile={data?.profile || null} isLoading={isLoading} />
          </Route>
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer profile={data?.profile || null} />
    </>
  );
}

function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
