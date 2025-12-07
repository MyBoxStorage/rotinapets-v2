import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Clock, Calendar, User, ArrowRight, Dog, Cat, Brain, Zap, Syringe, PawPrint, Home, BookOpen } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import yogaImage from "@assets/generated_images/yoga_with_dog_nearby.png";
import meditationImage from "@assets/generated_images/meditation_with_cat.png";
import dogImage from "@assets/generated_images/happy_trained_dog_home.png";
import catImage from "@assets/generated_images/cat_on_scratching_post.png";
import familyImage from "@assets/generated_images/family_with_pets_home.png";

interface Article {
  id: string;
  slug: string;
  title: string;
  category: string;
  categoryIcon: typeof Dog;
  readTime: string;
  date: string;
  author: string;
  image: string;
  content: string[];
}

const articles: Article[] = [
  {
    id: "1",
    slug: "meditacao-com-pet",
    title: "5 Técnicas de Meditação para Começar o Dia com Seu Pet",
    category: "Bem-estar Mental",
    categoryIcon: Brain,
    readTime: "6 min",
    date: "05 Dez 2025",
    author: "Equipe Rotina Pets",
    image: meditationImage,
    content: [
      "A meditação é uma prática milenar que traz inúmeros benefícios para a saúde mental e física. Quando combinada com a presença reconfortante do seu pet, os resultados podem ser ainda mais surpreendentes. Estudos mostram que a companhia de animais reduz os níveis de cortisol e aumenta a produção de oxitocina, o hormônio do bem-estar.",
      "## 1. Meditação da Respiração Consciente",
      "Sente-se confortavelmente com seu pet ao lado. Feche os olhos e concentre-se na sua respiração. Inspire profundamente pelo nariz contando até quatro, segure por dois segundos e expire lentamente pela boca. Enquanto respira, sinta o calor do corpo do seu pet próximo a você. Faça isso por cinco minutos todas as manhãs.",
      "## 2. Meditação do Carinho Consciente",
      "Esta técnica é especialmente poderosa para quem tem gatos ou cães calmos. Sente-se em um local tranquilo e comece a acariciar seu pet de forma lenta e consciente. Preste atenção na textura do pelo, na temperatura do corpo e no ritmo da respiração do animal. Essa prática acalma ambos e fortalece o vínculo entre vocês.",
      "## 3. Meditação Guiada com Sons da Natureza",
      "Use aplicativos ou vídeos de meditação guiada que incluam sons de natureza. Muitos pets, especialmente cães, respondem bem a sons de pássaros e água corrente. Sente-se junto ao seu animal e deixe que os sons naturais acalmem vocês dois simultaneamente.",
      "## 4. Yoga Matinal com Seu Cão",
      "Se você tem um cachorro, experimente fazer posturas simples de yoga com ele por perto. Muitos cães naturalmente se aproximam quando seus tutores estão no chão, o que pode tornar a prática mais divertida. Comece com posturas básicas como a posição da criança ou o cachorro olhando para baixo.",
      "## 5. Meditação da Gratidão",
      "Antes de começar seu dia, sente-se com seu pet e mentalmente liste cinco coisas pelas quais você é grato, incluindo a presença do seu animal. Essa prática simples muda sua perspectiva para o dia e fortalece sentimentos positivos.",
      "## Dicas para uma Prática Consistente",
      "Para criar o hábito da meditação matinal com seu pet, escolha um horário fixo todos os dias. Comece com apenas cinco minutos e aumente gradualmente. Crie um espaço especial com uma almofada ou manta onde seu pet se sinta confortável. Lembre-se: a consistência é mais importante que a duração.",
      "Incorporar seu pet na rotina de meditação não só beneficia você, mas também proporciona momentos de calma e conexão para seu animal. Experimente essas técnicas e descubra qual funciona melhor para a sua dupla.",
    ],
  },
  {
    id: "2",
    slug: "exercicios-com-cachorro",
    title: "Exercícios Matinais com Seu Cachorro",
    category: "Saúde Física",
    categoryIcon: Dog,
    readTime: "7 min",
    date: "03 Dez 2025",
    author: "Equipe Rotina Pets",
    image: yogaImage,
    content: [
      "Manter uma rotina de exercícios físicos é fundamental tanto para você quanto para seu cão. Cães que não gastam energia adequadamente podem desenvolver problemas comportamentais como ansiedade, latidos excessivos e destruição de objetos. Da mesma forma, humanos sedentários enfrentam diversos riscos à saúde. Por que não unir o útil ao agradável?",
      "## Por Que Exercitar-se com Seu Cão?",
      "Exercícios conjuntos fortalecem o vínculo entre tutor e pet, economizam tempo na rotina diária e aumentam a motivação para manter a consistência. Quando você sabe que seu amigo de quatro patas está esperando ansiosamente pelo passeio matinal, fica muito mais difícil apertar o botão de soneca.",
      "## 1. Caminhada Power",
      "A caminhada acelerada é perfeita para começar. Inicie com cinco minutos de aquecimento em ritmo leve, depois acelere por quinze minutos e finalize com mais cinco minutos de desaceleração. Mantenha a guia firme mas não tensa, e encoraje seu cão a manter o passo ao seu lado.",
      "## 2. Corrida Leve (Jogging)",
      "Se seu cão tem porte médio a grande e boa saúde, a corrida leve é excelente. Comece devagar e aumente a distância gradualmente ao longo de semanas. Evite correr em horários muito quentes e sempre leve água para vocês dois. Atenção: filhotes e cães idosos não devem correr longas distâncias.",
      "## 3. Treino Intervalado no Parque",
      "Alterne entre corrida leve e caminhada rápida. Por exemplo: corra por um minuto, caminhe por dois minutos, repita por vinte minutos. Enquanto você faz os intervalos, inclua comandos para seu cão como sentar durante as pausas. Isso trabalha o corpo e a mente do animal.",
      "## 4. Exercícios de Agilidade Caseiros",
      "Monte um pequeno circuito no quintal ou parque com cones improvisados (garrafas pet funcionam bem). Guie seu cão através do percurso enquanto você também se movimenta. Pule, abaixe, corra ao redor dos obstáculos. É divertido e queima muitas calorias.",
      "## 5. Brincadeira de Buscar Ativo",
      "Transforme o clássico 'buscar' em um exercício para você também. Em vez de ficar parado jogando a bola, corra junto com seu cão algumas vezes, faça agachamentos enquanto espera ele voltar, ou jogue a bola em direções diferentes para você também se mover.",
      "## Cuidados Importantes",
      "Sempre consulte um veterinário antes de iniciar uma rotina intensa de exercícios com seu cão, especialmente se ele for de raça braquicefálica (focinho achatado) como Buldogue ou Pug. Hidrate-se bem, evite horários de sol forte e respeite os limites do seu animal. Use o Rotina Pets para registrar os exercícios e acompanhar o progresso de vocês dois.",
    ],
  },
  {
    id: "3",
    slug: "tecnica-pomodoro-pets",
    title: "Técnica Pomodoro para Produtividade com Pausas para Pets",
    category: "Produtividade",
    categoryIcon: Zap,
    readTime: "5 min",
    date: "01 Dez 2025",
    author: "Equipe Rotina Pets",
    image: familyImage,
    content: [
      "Se você trabalha de casa e tem pets, sabe como é desafiador manter o foco enquanto seu gato insiste em deitar no teclado ou seu cachorro traz o brinquedo para você jogar. A boa notícia é que a Técnica Pomodoro pode ser adaptada para incluir seus animais de forma produtiva para todos.",
      "## O Que é a Técnica Pomodoro?",
      "Criada por Francesco Cirillo nos anos 1980, a Técnica Pomodoro consiste em dividir o trabalho em blocos de 25 minutos (chamados 'pomodoros') seguidos de pausas curtas de 5 minutos. Após quatro pomodoros, faz-se uma pausa maior de 15 a 30 minutos. Esse método aumenta o foco e reduz a fadiga mental.",
      "## Adaptando para Quem Tem Pets",
      "A ideia é simples: use as pausas de 5 minutos para dar atenção ao seu pet. Isso satisfaz a necessidade de interação do animal e você ainda ganha um momento de descompressão. Seu pet aprende rapidamente que haverá um 'horário especial' e tende a incomodar menos durante os pomodoros.",
      "## Como Implementar",
      "Primeiro, configure um timer para 25 minutos e comprometa-se a manter o foco total nesse período. Diga ao seu pet que é 'hora de trabalhar' (sim, eles aprendem!). Quando o timer tocar, levante-se e dedique 5 minutos ao seu animal: brinque com o gato usando uma varinha, faça um carinho demorado no cachorro, ou simplesmente ofereça um petisco.",
      "## Atividades de Pausa por Tipo de Pet",
      "Para cães: jogue uma bolinha pelo corredor, pratique um comando rápido com recompensa, faça uma mini sessão de carinho na barriga. Para gatos: brinque com a varinha de penas, jogue uma bolinha de papel, ofereça um snack. Para ambos: simplesmente sente-se ao lado deles e faça carinho consciente.",
      "## A Pausa Longa",
      "Após quatro pomodoros, sua pausa de 15-30 minutos é perfeita para um passeio rápido com o cachorro ou uma sessão mais elaborada de brincadeira com o gato. Esse tempo maior permite que você recarregue as energias e que seu pet gaste a energia acumulada.",
      "## Benefícios Comprovados",
      "Usuários que adaptaram o Pomodoro para incluir pets relatam maior satisfação no trabalho, menos interrupções desorganizadas e pets mais calmos durante o expediente. O segredo está na previsibilidade: quando o animal sabe que terá sua atenção em breve, ele consegue esperar mais pacientemente.",
      "## Ferramentas Úteis",
      "Use o tracker de hábitos do Rotina Pets para registrar quantos pomodoros você completa por dia e quais atividades fez com seu pet nas pausas. Com o tempo, você identificará padrões e poderá otimizar ainda mais sua rotina. Experimente por uma semana e veja a diferença!",
    ],
  },
  {
    id: "4",
    slug: "enriquecimento-ambiental-gatos",
    title: "Enriquecimento Ambiental para Gatos",
    category: "Cuidados com Gatos",
    categoryIcon: Cat,
    readTime: "8 min",
    date: "28 Nov 2025",
    author: "Equipe Rotina Pets",
    image: catImage,
    content: [
      "Gatos são predadores naturais com instintos fortes de caça, escalada e exploração. Quando vivem exclusivamente em ambientes internos, podem desenvolver tédio, estresse e problemas comportamentais se não tiverem estímulos adequados. O enriquecimento ambiental é a solução para manter seu felino mental e fisicamente saudável.",
      "## O Que é Enriquecimento Ambiental?",
      "Enriquecimento ambiental significa modificar o ambiente do gato para oferecer estímulos que atendam suas necessidades naturais. Isso inclui oportunidades para escalar, arranhar, caçar (mesmo que de brincadeira), se esconder e observar o mundo. Um ambiente enriquecido reduz comportamentos indesejados como arranhar móveis ou agressividade.",
      "## Espaço Vertical",
      "Gatos adoram altura. Instale prateleiras em diferentes níveis nas paredes, criando uma espécie de 'estrada' para seu gato percorrer. Árvores de gato (cat trees) são essenciais e devem ter múltiplos níveis. Coloque pelo menos uma estrutura alta perto de uma janela para que o gato possa observar o exterior.",
      "## Arranhadores Estratégicos",
      "Gatos precisam arranhar para manter as unhas saudáveis e marcar território. Ofereça diferentes tipos de arranhadores: verticais, horizontais, de sisal, de papelão. Posicione-os em locais estratégicos como perto de onde o gato dorme (eles gostam de arranhar ao acordar) e perto de móveis que ele costuma atacar.",
      "## Esconderijos e Tocas",
      "Gatos se sentem seguros em espaços pequenos e fechados. Caixas de papelão são opções gratuitas e adoradas pelos felinos. Tendas para gatos, tocas de tecido ou simplesmente um cobertor sobre uma cadeira criam refúgios perfeitos. Tenha pelo menos um esconderijo por gato na casa.",
      "## Estimulação Mental",
      "Comedouros interativos e puzzles alimentares fazem o gato 'trabalhar' pela comida, simulando a caça. Existem brinquedos que dispensam ração quando manipulados. Você também pode esconder petiscos pela casa para o gato encontrar, ou usar caixas de ovo com ração dentro para ele pescar.",
      "## Janela para o Mundo",
      "A 'TV de gato' é a janela. Instale um suporte de janela (cat shelf) onde o felino possa deitar e observar pássaros, pessoas e carros. Se possível, coloque um comedouro de pássaros do lado de fora da janela para entretenimento extra. Alguns tutores deixam vídeos de pássaros na TV quando saem.",
      "## Brincadeiras Interativas Diárias",
      "Nenhum enriquecimento substitui a brincadeira com o tutor. Dedique pelo menos 15 minutos por dia para brincar ativamente com varinhas de penas, lasers (sempre termine com um brinquedo físico para o gato 'capturar') ou bolinhas. O melhor horário é antes das refeições, simulando o ciclo caça-comer-dormir.",
      "## Plantas Seguras",
      "Erva-de-gato (catnip) e capim-de-gato são seguros e adorados pelos felinos. Você pode plantar em vasinhos e deixar acessíveis. Atenção: muitas plantas domésticas são tóxicas para gatos, então pesquise antes de introduzir qualquer vegetação.",
      "Use o Rotina Pets para criar lembretes de sessões de brincadeira diárias e registrar quais tipos de enriquecimento seu gato mais aprecia. Com o tempo, você terá um ambiente perfeitamente adaptado às preferências do seu felino.",
    ],
  },
  {
    id: "5",
    slug: "lembretes-vacinas-vermifugos",
    title: "Lembretes de Saúde: Vacinas e Vermífugos",
    category: "Saúde Pet",
    categoryIcon: Syringe,
    readTime: "6 min",
    date: "25 Nov 2025",
    author: "Equipe Rotina Pets",
    image: dogImage,
    content: [
      "Manter as vacinas e vermífugos do seu pet em dia é uma das responsabilidades mais importantes de um tutor. Essas medidas preventivas protegem não apenas o seu animal, mas também sua família e outros pets com quem ele possa ter contato. Infelizmente, com a correria do dia a dia, é comum esquecer essas datas cruciais.",
      "## Por Que Vacinas São Tão Importantes?",
      "Vacinas protegem contra doenças graves e muitas vezes fatais como cinomose, parvovirose e raiva em cães, e panleucopenia, calicivirose e rinotraqueíte em gatos. A raiva, especificamente, é obrigatória por lei no Brasil e representa risco de saúde pública. Pets não vacinados correm risco constante de contrair essas enfermidades.",
      "## Calendário Básico de Vacinação",
      "Filhotes geralmente recebem as primeiras vacinas entre 6 e 8 semanas de vida, com reforços a cada 3-4 semanas até completarem o protocolo inicial. Após isso, as vacinas polivalentes são reforçadas anualmente. A vacina antirrábica é aplicada a partir de 4 meses e reforçada todo ano. Consulte seu veterinário para um protocolo personalizado.",
      "## Vermífugos: Quando e Por Quê",
      "Vermes intestinais são extremamente comuns em pets e podem causar problemas sérios de saúde, além de serem transmissíveis para humanos (zoonoses). Filhotes devem ser vermifugados a cada 15 dias até os 3 meses, depois mensalmente até os 6 meses. Adultos devem receber vermífugo a cada 3-4 meses, ou conforme orientação veterinária.",
      "## Antipulgas e Carrapatos",
      "Pulgas e carrapatos não são apenas incômodos - podem transmitir doenças graves como erliquiose e babesiose. A frequência de aplicação depende do produto utilizado: alguns são mensais, outros trimestrais. O importante é manter a regularidade. Pets que têm acesso a áreas externas ou contato com outros animais precisam de atenção redobrada.",
      "## Como Nunca Mais Esquecer",
      "A melhor estratégia é usar um sistema de lembretes confiável. O Rotina Pets foi desenvolvido exatamente para isso: na aba Saúde, você pode registrar todas as vacinas e medicamentos do seu pet, e o sistema calcula automaticamente quando será a próxima dose. Você recebe alertas antes da data para ter tempo de agendar.",
      "## Organizando os Documentos",
      "Mantenha a carteira de vacinação física em local seguro e fotografe cada nova vacina aplicada. No Rotina Pets, você pode criar anotações com informações como número do lote, veterinário responsável e qualquer reação observada. Esse histórico é valioso em emergências ou quando você muda de veterinário.",
      "## Dicas Extras",
      "Algumas vacinas podem causar sonolência ou leve febre nas primeiras 24 horas - isso é normal. Evite banhos e exercícios intensos nos dois dias após a vacinação. Se observar reações mais severas como inchaço no local, vômitos ou dificuldade para respirar, procure o veterinário imediatamente.",
      "Cuidar da saúde preventiva do seu pet é um ato de amor. Com o Rotina Pets, você nunca mais vai esquecer uma vacina ou vermífugo. Cadastre seu pet agora e configure os primeiros lembretes - seu amigo de quatro patas agradece!",
    ],
  },
];

export default function BlogArticle() {
  const { slug } = useParams();
  const { user } = useAuth();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Artigo não encontrado</h1>
        <p className="text-muted-foreground mb-8">
          O artigo que você procura não existe ou foi removido.
        </p>
        <Link href="/dicas">
          <Button className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Voltar para Dicas
          </Button>
        </Link>
      </div>
    );
  }

  const Icon = article.categoryIcon;
  const otherArticles = articles.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <div className="min-h-screen">
      {!user && (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
          <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-md bg-primary flex items-center justify-center">
                <PawPrint className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold hidden sm:inline">Rotina Pets</span>
            </Link>
            <div className="flex items-center gap-2 flex-wrap">
              <Link href="/"><Button variant="ghost" size="sm" className="gap-2"><Home className="w-4 h-4" />Início</Button></Link>
              <Link href="/funcionalidades"><Button variant="ghost" size="sm" className="gap-2"><Zap className="w-4 h-4" />Funcionalidades</Button></Link>
              <Link href="/auth"><Button size="sm" className="gap-2"><PawPrint className="w-4 h-4" />Entrar</Button></Link>
            </div>
          </div>
        </header>
      )}
      <div className="relative h-64 md:h-96 overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="container mx-auto">
            <Link href="/dicas">
              <Button variant="outline" size="sm" className="gap-2 mb-4 bg-background/20 backdrop-blur border-white/20 text-white hover:bg-background/40">
                <ArrowLeft className="w-4 h-4" />
                Voltar
              </Button>
            </Link>
            <Badge variant="secondary" className="mb-3">
              <Icon className="w-4 h-4 mr-1" />
              {article.category}
            </Badge>
            <h1 className="text-2xl md:text-4xl font-bold text-white mb-4">
              {article.title}
            </h1>
            <div className="flex items-center gap-4 text-white/80 text-sm flex-wrap">
              <span className="flex items-center gap-1">
                <User className="w-4 h-4" />
                {article.author}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {article.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {article.readTime} de leitura
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          <article className="lg:col-span-2 prose prose-slate dark:prose-invert max-w-none">
            {article.content.map((paragraph, index) => {
              if (paragraph.startsWith("## ")) {
                return (
                  <h2 key={index} className="text-xl font-bold mt-8 mb-4">
                    {paragraph.replace("## ", "")}
                  </h2>
                );
              }
              return (
                <p key={index} className="text-muted-foreground leading-relaxed mb-4">
                  {paragraph}
                </p>
              );
            })}

            <div className="mt-12 p-6 bg-primary/10 rounded-md">
              <h3 className="font-bold mb-2">Gostou deste conteúdo?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Crie sua conta gratuita no Rotina Pets e tenha acesso a todas as funcionalidades para organizar a vida do seu pet!
              </p>
              <Link href="/auth">
                <Button className="gap-2">
                  Criar Conta Grátis
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </article>

          <aside className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-4">Outros Artigos</h3>
                <div className="space-y-4">
                  {otherArticles.map((other) => {
                    const OtherIcon = other.categoryIcon;
                    return (
                      <Link key={other.id} href={`/blog/${other.slug}`}>
                        <div className="flex items-start gap-3 p-3 rounded-md hover-elevate cursor-pointer">
                          <div className="p-2 bg-primary/10 rounded-md flex-shrink-0">
                            <OtherIcon className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <h4 className="text-sm font-medium line-clamp-2">{other.title}</h4>
                            <span className="text-xs text-muted-foreground">{other.readTime}</span>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Organize a Rotina do Seu Pet</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Com o Rotina Pets você gerencia saúde, alimentação e hábitos do seu companheiro.
                </p>
                <Link href="/auth">
                  <Button className="w-full gap-2">
                    Começar Agora
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}

export { articles };
