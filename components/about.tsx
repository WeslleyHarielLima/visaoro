import { Target, Lightbulb, TrendingUp } from "lucide-react"

export function About() {
  return (
    <section className="py-20 lg:py-32 relative" id="sobre">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Quem Somos</h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            A <span className="text-primary font-semibold">Visão Ro</span> é uma empresa em crescimento especializada em
            soluções de monitoramento inteligente. Desenvolvemos tecnologia para proteger e otimizar ativos através de
            sistemas integrados de vigilância e controle.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              icon: Target,
              title: "Missão",
              description:
                "Fornecer soluções de monitoramento acessíveis e eficientes que ajudam empresas e condomínios a proteger seus ativos com tecnologia de qualidade.",
            },
            {
              icon: TrendingUp,
              title: "Visão",
              description:
                "Crescer como referência em tecnologia de monitoramento inteligente, expandindo nossas soluções e alcançando novos mercados.",
            },
            {
              icon: Lightbulb,
              title: "Valores",
              description:
                "Inovação, qualidade e compromisso com nossos clientes. Buscamos constantemente melhorar nossas soluções e serviços.",
            },
          ].map((item, index) => (
            <div key={index} className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors space-y-4">
                <div className="inline-flex p-3 rounded-lg bg-primary/10 text-primary">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 md:p-12 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20 max-w-4xl mx-auto">
          <p className="text-lg text-center text-balance leading-relaxed">
            Estamos construindo o futuro do monitoramento inteligente com{" "}
            <span className="text-primary font-semibold">tecnologia moderna</span>,{" "}
            <span className="text-accent font-semibold">atendimento personalizado</span> e{" "}
            <span className="text-primary font-semibold">soluções flexíveis</span> que crescem junto com seu negócio.
          </p>
        </div>
      </div>
    </section>
  )
}
