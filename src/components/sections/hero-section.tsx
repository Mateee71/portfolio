import { ArrowDownRight, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function HeroSection() {
  return (
    <section id="home" className="px-5 pb-20 pt-28 sm:px-8 lg:pt-36">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 text-center">
        <div className="flex flex-wrap justify-center gap-2">
          <Badge variant="secondary">Undergraduate Student</Badge>
          <Badge variant="secondary">Coder</Badge>
          <Badge variant="secondary">Freelancer</Badge>
        </div>

        <div className="w-full space-y-5">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-muted-foreground">
            Hi, i am
          </p>

          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-2xl lg:text-2xl">
            Kovács Máté
          </h1>

          <div className="relative mx-auto mt-8 w-full max-w-7xl overflow-hidden rounded-xl border border-white/10 bg-[#202122] px-4 py-14 shadow-2xl shadow-black/40 sm:px-8 sm:py-20 lg:-mx-12 lg:w-[calc(100%+6rem)]">
            <div className="animated-gradient absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.14),rgba(20,184,166,0.22),rgba(59,130,246,0.18),rgba(255,255,255,0.08))]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.16),transparent_42%)]" />

            <p className="relative select-none bg-gradient-to-r from-white via-neutral-300 to-teal-300 bg-clip-text text-6xl font-bold tracking-tight text-transparent sm:text-8xl lg:text-[10rem]">
              Kovács.
            </p>
          </div>
        </div>

        <div className="flex flex-row gap-3">
          <Button asChild>
            <a href="#projects">
              Projects
              <ArrowDownRight className="size-4" />
            </a>
          </Button>

          <Button variant="outline" asChild>
            <a href="#contact">
              Contact
              <Mail className="size-4" />
            </a>
          </Button>
        </div>

        
      </div>
    </section>
  )
}