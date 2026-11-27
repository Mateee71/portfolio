import { Badge } from "@/components/ui/badge"
import { skills } from "@/data/skills"

export function SkillsSection() {
  return (
    <section id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-bold tracking-tight">Technológiák</h2>

        <div className="mt-6 flex flex-wrap gap-3">
          {skills.map((skill) => (
            <Badge key={skill} variant="secondary">
              {skill}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  )
}