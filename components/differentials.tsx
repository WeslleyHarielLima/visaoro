import { Zap, Database, Shield, TrendingUp } from "lucide-react"

export function Differentials() {
  return (
    <section className="py-20 lg:py-32" id="diferenciais">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center space-y-6 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Como Funciona</h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Nosso ecossistema integrado oferece performance excepcional e resultados mensuráveis
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
          {/* Left side - Image */}
          <div className="order-2 lg:order-1">
            <div className="relative rounded-xl overflow-hidden border border-border bg-card shadow-xl">
              <img src="/integrated-monitoring-ecosystem-dashboard-showing-.jpg" alt="Ecossistema Integrado" className="w-full h-auto" />
            </div>
          </div>

          {/* Right side - Features */}
          <div className="order-1 lg:order-2 space-y-8">
            {[
              {
                icon: Database,
                title: "Inteligência de Dados",
                description:
                  "Processamento e análise de milhões de dados em tempo real com machine learning e IA avançada.",
              },
              {
                icon: Zap,
                title: "Automação Completa",
                description: "Workflows automatizados que eliminam tarefas repetitivas e aceleram a tomada de decisão.",
              },
              {
                icon: Shield,
                title: "Confiabilidade Total",
                description: "Infraestrutura redundante com 99.9% de uptime garantido e backups automáticos.",
              },
              {
                icon: TrendingUp,
                title: "Alta Performance",
                description:
                  "Latência ultrabaixa e processamento distribuído para resposta instantânea a eventos críticos.",
              },
            ].map((feature, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="inline-flex p-3 rounded-lg bg-primary/10 text-primary">
                    <feature.icon className="h-6 w-6" />
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
