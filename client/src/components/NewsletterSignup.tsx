import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, CheckCircle2, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface NewsletterSubscription {
  email: string;
  subscribedAt: string;
}

const STORAGE_KEY = "rotinaPets_newsletter";

export function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const subscriptions: NewsletterSubscription[] = JSON.parse(stored);
        if (subscriptions.length > 0) {
          const lastSubscription = subscriptions[subscriptions.length - 1];
          setSubscribedEmail(lastSubscription.email);
          setIsSubscribed(true);
        }
      } catch {
        console.error("Erro ao carregar inscrição da newsletter");
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const trimmedEmail = email.trim().toLowerCase();
    
    const newSubscription: NewsletterSubscription = {
      email: trimmedEmail,
      subscribedAt: new Date().toISOString(),
    };

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const subscriptions: NewsletterSubscription[] = stored ? JSON.parse(stored) : [];
      
      const alreadySubscribed = subscriptions.some(sub => sub.email.toLowerCase() === trimmedEmail);
      if (alreadySubscribed) {
        toast({
          title: "E-mail já cadastrado",
          description: "Este e-mail já está inscrito na newsletter.",
          variant: "destructive",
        });
        return;
      }
      
      subscriptions.push(newSubscription);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(subscriptions));
      
      setSubscribedEmail(email);
      setIsSubscribed(true);
      
      toast({
        title: "Inscrição realizada!",
        description: "Você receberá nossas dicas semanais.",
      });
    } catch {
      toast({
        title: "Erro ao salvar",
        description: "Tente novamente mais tarde.",
        variant: "destructive",
      });
    }
  };

  if (isSubscribed) {
    return (
      <Card className="bg-secondary/20 border-secondary/30">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center">
              <CheckCircle2 className="h-5 w-5 text-secondary-foreground" />
            </div>
            <div>
              <p className="font-medium">Inscrição confirmada!</p>
              <p className="text-sm text-muted-foreground">
                {subscribedEmail ? `${subscribedEmail} receberá nossas dicas.` : "Você receberá nossas dicas semanais."}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-primary/5 border-primary/20">
      <CardContent className="pt-6">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="h-5 w-5 text-primary" />
          <h3 className="font-semibold">Receba Dicas Semanais</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          Inscreva-se para receber dicas de rotina, bem-estar e cuidados com pets.
        </p>
        <form onSubmit={handleSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              className="pl-10"
              required
              data-testid="input-newsletter-email"
            />
          </div>
          <Button type="submit" data-testid="button-newsletter-submit">
            Inscrever
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
