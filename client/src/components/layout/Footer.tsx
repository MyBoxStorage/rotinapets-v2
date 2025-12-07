import { Link } from "wouter";
import { PawPrint, Mail, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-md bg-primary">
                <PawPrint className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">Rotina Pets</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Gerencie sua rotina diária integrada ao cuidado dos seus pets.
              Produtividade, bem-estar e amor pelos animais em um só lugar.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Navegação</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-home">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/rotina" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-rotina">
                  Minha Rotina
                </Link>
              </li>
              <li>
                <Link href="/caes" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-caes">
                  Adestramento de Cães
                </Link>
              </li>
              <li>
                <Link href="/gatos" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-gatos">
                  Cuidados com Gatos
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Conteúdo</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/dicas" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-dicas">
                  Dicas Gerais
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-blog">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contato" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-contato">
                  Contato
                </Link>
              </li>
              <li>
                <Link href="/privacidade" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-privacidade">
                  Política de Privacidade
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Receba dicas semanais de rotina e cuidados com pets.
            </p>
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">contato@rotinapets.com</span>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Rotina Pets. Todos os direitos reservados.
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Feito com <Heart className="h-4 w-4 text-destructive" /> para você e seus pets
          </p>
        </div>
      </div>
    </footer>
  );
}
