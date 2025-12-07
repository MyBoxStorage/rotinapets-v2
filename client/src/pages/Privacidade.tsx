import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Cookie, Database, Lock, Eye, Mail } from "lucide-react";

export default function Privacidade() {
  const sections = [
    {
      icon: Database,
      title: "Coleta de Dados",
      content: `O Rotina Pets coleta apenas as informações necessárias para o funcionamento do serviço:
      
      - Dados de cadastro (e-mail, nome de usuário)
      - Informações dos seus pets (nome, idade, raça)
      - Dados de rotina e hábitos que você registra
      - Preferências de uso do aplicativo
      
      Não coletamos dados sensíveis como localização precisa, informações financeiras ou dados de saúde pessoal.`,
    },
    {
      icon: Lock,
      title: "Segurança",
      content: `Seus dados são protegidos com medidas de segurança adequadas:
      
      - Conexões criptografadas (HTTPS)
      - Senhas armazenadas com hash seguro
      - Acesso restrito aos dados
      - Backups regulares
      
      Trabalhamos continuamente para manter a segurança dos seus dados.`,
    },
    {
      icon: Cookie,
      title: "Cookies",
      content: `Utilizamos cookies apenas para funcionalidades essenciais:
      
      - Manter você logado na sua conta
      - Lembrar suas preferências (tema claro/escuro)
      - Melhorar a experiência de navegação
      
      Não utilizamos cookies de rastreamento de terceiros para publicidade.`,
    },
    {
      icon: Eye,
      title: "Uso dos Dados",
      content: `Seus dados são utilizados exclusivamente para:
      
      - Fornecer as funcionalidades do Rotina Pets
      - Personalizar sua experiência
      - Enviar lembretes que você configurou
      - Melhorar nossos serviços
      
      Nunca vendemos ou compartilhamos seus dados com terceiros para fins comerciais.`,
    },
    {
      icon: Shield,
      title: "Seus Direitos",
      content: `Você tem controle total sobre seus dados:
      
      - Acesso: Pode visualizar todos os seus dados
      - Correção: Pode editar suas informações
      - Exclusão: Pode solicitar a remoção completa
      - Portabilidade: Pode exportar seus dados
      
      Para exercer qualquer direito, entre em contato conosco.`,
    },
    {
      icon: Mail,
      title: "Contato",
      content: `Para questões sobre privacidade:
      
      E-mail: privacidade@rotinapets.com
      
      Respondemos solicitações em até 48 horas úteis.
      
      Esta política pode ser atualizada periodicamente. Notificaremos sobre mudanças significativas.`,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Política de Privacidade</h1>
          <p className="text-muted-foreground">
            Última atualização: Dezembro de 2024
          </p>
        </div>

        <Card className="mb-8">
          <CardContent className="pt-6">
            <p className="text-muted-foreground">
              O Rotina Pets valoriza sua privacidade. Esta política explica como
              coletamos, usamos e protegemos suas informações. Nosso compromisso é
              ser transparente e respeitar seus dados.
            </p>
          </CardContent>
        </Card>

        <div className="space-y-6">
          {sections.map((section, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                    <section.icon className="h-5 w-5 text-primary" />
                  </div>
                  {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground whitespace-pre-line">
                  {section.content}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
