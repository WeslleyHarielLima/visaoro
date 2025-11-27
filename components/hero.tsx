import { Button } from "@/components/ui/button"
import { Eye, ArrowRight, Sparkles } from "lucide-react"

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary">
            <Sparkles className="h-4 w-4" />
            <span>Tecnologia de Monitoramento de Última Geração</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
            Inteligência e Controle em{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary">
              Tempo Real
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Soluções avançadas de monitoramento para vias urbanas, áreas agrícolas, ambientes corporativos e smart
            cities. Transforme dados em ação com IA e automação inteligente.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 group">
              Solicitar Demonstração
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base px-8 border-primary/30 hover:bg-primary/10 bg-transparent"
            >
              <Eye className="mr-2 h-5 w-5" />
              Falar com Especialista
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 max-w-4xl mx-auto">
            {[
              { value: "24/7", label: "Monitoramento Contínuo" },
              { value: "99.9%", label: "Uptime Garantido" },
              { value: "30%", label: "Custos Reduzidos" },
              { value: "50ms", label: "Tempo de Resposta" },
            ].map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Image Placeholder */}
      <div className="container mx-auto px-4 pt-16 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-xl overflow-hidden border border-border/50 bg-card/50 backdrop-blur shadow-2xl">
            <img
              src="/futuristic-monitoring-dashboard-with-multiple-scre.jpg"
              alt="Dashboard de Monitoramento Inteligente"
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}
