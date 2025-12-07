import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/hooks/use-auth";
import { ProtectedRoute } from "@/lib/protected-route";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Landing from "@/pages/Landing";
import AuthPage from "@/pages/AuthPage";
import Home from "@/pages/Home";
import Rotina from "@/pages/Rotina";
import Caes from "@/pages/Caes";
import Gatos from "@/pages/Gatos";
import Dicas from "@/pages/Dicas";
import Blog from "@/pages/Blog";
import BlogArticle from "@/pages/BlogArticle";
import Funcionalidades from "@/pages/Funcionalidades";
import Contato from "@/pages/Contato";
import Privacidade from "@/pages/Privacidade";
import Calculadora from "@/pages/Calculadora";
import NotFound from "@/pages/not-found";
import { Loader2 } from "lucide-react";

function AppRoutes() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <Switch>
        <Route path="/" component={Landing} />
        <Route path="/auth" component={AuthPage} />
        <Route path="/funcionalidades" component={Funcionalidades} />
        <Route path="/blog" component={Blog} />
        <Route path="/blog/:slug" component={BlogArticle} />
        <Route path="/privacidade" component={Privacidade} />
        <Route component={Landing} />
      </Switch>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/rotina" component={Rotina} />
          <Route path="/caes" component={Caes} />
          <Route path="/gatos" component={Gatos} />
          <Route path="/dicas" component={Dicas} />
          <Route path="/blog" component={Blog} />
          <Route path="/blog/:slug" component={BlogArticle} />
          <Route path="/funcionalidades" component={Funcionalidades} />
          <Route path="/contato" component={Contato} />
          <Route path="/calculadora" component={Calculadora} />
          <Route path="/privacidade" component={Privacidade} />
          <Route path="/auth" component={Home} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <AppRoutes />
          <Toaster />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
