import { lazy, Suspense, useEffect } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";

const ERPSankhya = lazy(() => import("./pages/ERPSankhya"));
const NotFound = lazy(() => import("./pages/NotFound"));

/** Ao trocar de rota: rola até a âncora (#secao) ou volta ao topo. */
function ScrollManager() {
  const [location] = useLocation();
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    let tries = 0;
    const tick = () => {
      const el = document.getElementById(decodeURIComponent(hash));
      if (el) el.scrollIntoView();
      else if (tries++ < 20) setTimeout(tick, 50);
    };
    tick();
  }, [location]);
  return null;
}

function Router() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-ground" />}>
      <ScrollManager />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/erp-sankhya" component={ERPSankhya} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
