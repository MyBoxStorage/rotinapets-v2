import { FoodCalculator } from "@/components/FoodCalculator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calculator, Info } from "lucide-react";

export default function Calculadora() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-md bg-primary/20 flex items-center justify-center">
          <Calculator className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Calculadora de Ração</h1>
          <p className="text-muted-foreground">
            Calcule a quantidade ideal de ração para seu pet
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FoodCalculator />
        
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5" />
                Como Funciona
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Nossa calculadora utiliza uma fórmula baseada em recomendações veterinárias,
                considerando peso, idade e nível de atividade do seu pet.
              </p>
              <div className="space-y-3">
                <div className="p-3 rounded-md bg-muted/50">
                  <h4 className="font-medium text-sm mb-1">Peso</h4>
                  <p className="text-xs text-muted-foreground">
                    Base para o cálculo da quantidade diária de alimento.
                  </p>
                </div>
                <div className="p-3 rounded-md bg-muted/50">
                  <h4 className="font-medium text-sm mb-1">Idade</h4>
                  <p className="text-xs text-muted-foreground">
                    Filhotes precisam de mais alimento proporcionalmente; idosos precisam de menos.
                  </p>
                </div>
                <div className="p-3 rounded-md bg-muted/50">
                  <h4 className="font-medium text-sm mb-1">Atividade</h4>
                  <p className="text-xs text-muted-foreground">
                    Pets mais ativos queimam mais calorias e precisam de mais alimento.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Dicas Importantes</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">1.</span>
                  Sempre consulte um veterinário para recomendações específicas.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">2.</span>
                  O cálculo é uma estimativa; ajuste conforme necessário.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">3.</span>
                  Divida a ração em refeições regulares ao longo do dia.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">4.</span>
                  Monitore o peso do pet e ajuste a quantidade se necessário.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">5.</span>
                  Água fresca deve estar sempre disponível.
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
