import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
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
import { portfolioData } from "@/data/portfolioData";

function Router() {
  const data = portfolioData;
  const isLoading = false;

  return (
    <>
      <Navigation profile={data.profile} />
      <main className="min-h-screen">
        <Switch>
          <Route path="/">
            <Home data={data} isLoading={isLoading} />
          </Route>
          <Route path="/presentation">
            <Presentation data={data} isLoading={isLoading} />
          </Route>
          <Route path="/competences">
            <Competences competences={data.competences} isLoading={isLoading} />
          </Route>
          <Route path="/competences/:id">
            <CompetenceDetail
              competences={data.competences}
              realisations={data.realisations}
              isLoading={isLoading}
            />
          </Route>
          <Route path="/realisations">
            <Realisations realisations={data.realisations} isLoading={isLoading} />
          </Route>
          <Route path="/realisations/:id">
            <RealisationDetail
              realisations={data.realisations}
              competences={data.competences}
              isLoading={isLoading}
            />
          </Route>
          <Route path="/parcours">
            <Parcours experiences={data.experiences} isLoading={isLoading} />
          </Route>
          <Route path="/contact">
            <Contact profile={data.profile} isLoading={isLoading} />
          </Route>
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer profile={data.profile} />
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
