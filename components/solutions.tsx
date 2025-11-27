import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Building2, Truck, Droplets, Camera } from "lucide-react"

export function Solutions() {
  const solutions = [
    {
      icon: Building2,
      title: "Monitoramento de Condomínios",
      description:
        "Sistema completo de vigilância para condomínios com câmeras IP, controle de acesso e central de monitoramento para garantir a segurança dos moradores.",
    },
    {
      icon: Truck,
      title: "Monitoramento de Frotas",
      description:
        "Rastreamento em tempo real de veículos, otimização de rotas, controle de combustível e relatórios completos para gestão eficiente de frotas.",
    },
    {
      icon: Droplets,
      title: "Monitoramento de Combustíveis",
      description:
        "Controle inteligente de abastecimento, detecção de vazamentos, gestão de estoque e prevenção de furtos em tanques e postos.",
    },
    {
      icon: Camera,
      title: "Monitoramento por Vídeo",
      description:
        "Solução avançada de videomonitoramento com câmeras de alta definição, gravação em nuvem, acesso remoto e análise inteligente de imagens.",
    },
  ]

  return (
    <section className="py-20 lg:py-32 bg-muted/30" id="solucoes">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center space-y-6 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Nossas Soluções</h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Tecnologia de monitoramento inteligente para proteger e otimizar seus ativos
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {solutions.map((solution, index) => (
            <Card
              key={index}
              className="group hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10"
            >
              <CardHeader className="space-y-4">
                <div className="inline-flex p-3 rounded-lg bg-primary/10 text-primary w-fit group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <solution.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">{solution.title}</CardTitle>
                <CardDescription className="leading-relaxed">{solution.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
