"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { Menu } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            VISÃO RO
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="#solucoes"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Soluções
            </Link>
            <Link
              href="#diferenciais"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Diferenciais
            </Link>
            <Link
              href="#casos-de-uso"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Casos de Uso
            </Link>
            <Link
              href="#contato"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Contato
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" size="sm">
              Login
            </Button>
            <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Solicitar Demo
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <Menu className="h-6 w-6" />
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pt-4 pb-2 space-y-3">
            <Link
              href="#solucoes"
              className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Soluções
            </Link>
            <Link
              href="#diferenciais"
              className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Diferenciais
            </Link>
            <Link
              href="#casos-de-uso"
              className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Casos de Uso
            </Link>
            <Link
              href="#contato"
              className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Contato
            </Link>
            <div className="flex flex-col gap-2 pt-2">
              <Button variant="ghost" size="sm" className="w-full">
                Login
              </Button>
              <Button size="sm" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Solicitar Demo
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
