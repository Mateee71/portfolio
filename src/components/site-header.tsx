import Image from "next/image"

import { Button } from "@/components/ui/button"

export function SiteHeader() {
  return (
    <header className="sticky top-5 z-50 px-5 sm:px-8">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-white/10 bg-background/75 px-4 backdrop-blur">
        <a href="#home" className="flex items-center gap-2 font-medium">
          <img src="/KM.svg" alt="KM logo" className="h-4 w-auto" />
          <span className="hidden sm:inline">Kovács.</span>
        </a>

        <nav className="flex items-center gap-5 text-sm text-muted-foreground">
          <a className="transition hover:text-foreground" href="#projects">
            Projects
          </a>

          <Button size="sm" asChild>
            <a href="#contact">Contact Me</a>
          </Button>
        </nav>
      </div>
    </header>
  )
}