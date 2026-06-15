import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import LandingPage from "./pages/LandingPage";
import AdvertorialPage from "./pages/AdvertorialPage";
import QuotePage from "./pages/QuotePage";
import LpaPage from "./pages/LpaPage";
import AdviserReviewPage from "./pages/AdviserReviewPage";
function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={LandingPage} />
      <Route path={"/trust-protection"} component={AdvertorialPage} />
      <Route path={"/trust-quote"} component={QuotePage} />
      <Route path={"/lasting-power-of-attorney-guide"} component={LpaPage} />
      <Route path={"/free-adviser-review"} component={AdviserReviewPage} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
