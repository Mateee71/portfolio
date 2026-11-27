import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { AboutSection } from "@/components/sections/about-section"
import { ContactSection } from "@/components/sections/contact-section"
import { HeroSection } from "@/components/sections/hero-section"
import { ProjectsSection } from "@/components/sections/projects-section"
import { SkillsSection } from "@/components/sections/skills-section"

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
{/*         <AboutSection />
        <SkillsSection /> */}
        <ProjectsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}