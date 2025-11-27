import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook, Twitter } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <Image src="/logo.png" alt="Visão Ro" width={160} height={50} className="h-10 w-auto" />
            <p className="text-sm text-muted-foreground leading-relaxed">
              Especialistas em monitoramento inteligente e soluções tecnológicas avançadas.
            </p>
            <div className="flex gap-3">
              <Link
                href="#"
                className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Solutions Column */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Soluções</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Monitoramento Urbano
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Monitoramento Agro
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Segurança Integrada
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  Smart Cities
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary transition-colors">
                  IA e Automação
                </Link>
              </li>
            </ul>
          </div>


          {/* Contact Column */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Contato</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Mail className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>visaorotech@gmail.com</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>+55 (69) 992975600</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span>
                  <br />
                  Porto Velho - RO
                  <br />
                  CEP: 76820266
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>&copy; 2025 Visão Ro. Todos os direitos reservados.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-primary transition-colors">
                Política de Privacidade
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                Termos de Uso
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                LGPD
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
