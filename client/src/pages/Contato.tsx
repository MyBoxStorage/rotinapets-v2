import { ContactForm } from "@/components/ContactForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MapPin, Clock, MessageSquare } from "lucide-react";

export default function Contato() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Contato</h1>
        <p className="text-muted-foreground">
          Entre em contato conosco. Ficaremos felizes em ajudar!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <ContactForm />
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Informações de Contato</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">E-mail</p>
                  <p className="text-sm text-muted-foreground">contato@rotinapets.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Horário de Atendimento</p>
                  <p className="text-sm text-muted-foreground">Segunda a Sexta, 9h às 18h</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Tempo de Resposta</p>
                  <p className="text-sm text-muted-foreground">Respondemos em até 24 horas úteis</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Localização</p>
                  <p className="text-sm text-muted-foreground">São Paulo, Brasil</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Perguntas Frequentes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  question: "O Rotina Pets é gratuito?",
                  answer: "Sim! Todas as funcionalidades básicas são gratuitas. Você pode usar trackers, guias e dicas sem custo.",
                },
                {
                  question: "Preciso criar conta para usar?",
                  answer: "Não é obrigatório, mas criar uma conta permite salvar seu progresso e dados dos seus pets.",
                },
                {
                  question: "Posso cadastrar quantos pets?",
                  answer: "Você pode cadastrar até 10 pets por conta, incluindo cães e gatos.",
                },
                {
                  question: "Como funciona o tracker de saúde?",
                  answer: "Você registra vacinas, peso e consultas, e o sistema envia lembretes automáticos.",
                },
              ].map((faq, index) => (
                <div key={index} className="p-4 rounded-md bg-muted/50" data-testid={`faq-${index}`}>
                  <p className="font-medium text-sm">{faq.question}</p>
                  <p className="text-sm text-muted-foreground mt-1">{faq.answer}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
