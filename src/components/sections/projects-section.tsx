"use client"

import Image from "next/image"
import { ArrowUpRight, Globe, Lock } from "lucide-react"
import { motion, type Variants } from "framer-motion"

import { projects } from "@/data/projects"

const projectCardVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 70,
      scale: 0.96,
    },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: index * 0.08,
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  }

export function ProjectsSection() {

    return (
    <section id="projects" className="px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-16">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Explore my latest projects
          </h2>
          <p className="mt-3 text-muted-foreground">
            Explore my creative and innovative projects that reflect my expertise.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.a
              key={project.id}
              href={project.locked ? undefined : project.href}
              target={project.locked ? undefined : "_blank"}
              rel={project.locked ? undefined : "noreferrer"}
              role={project.locked ? "link" : undefined}
              aria-disabled={project.locked || undefined}
              aria-label={project.locked ? `${project.title} — Locked` : undefined}
              title={project.locked ? "This project is locked" : undefined}
              className={`group overflow-hidden rounded-xl bg-[#202122] transition hover:bg-[#262729] ${project.locked ? "cursor-not-allowed" : ""}`}
              variants={projectCardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              custom={index}
            >
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-black">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                  loading={index < 2 ? "eager" : "lazy"}
                  className="object-cover transition duration-300 group-hover:scale-110"
                />
              </div>

              <div className="flex items-center justify-between gap-5 px-5 py-5">
                <div className="min-w-0">
                  <h3 className="truncate text-lg font-semibold leading-none">
                    {project.title}
                  </h3>
                  <p className="mt-1 truncate text-base text-muted-foreground">
                    {project.description}
                  </p>
                </div>

                <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full text-foreground">
                  <div className="h-5 w-5 overflow-hidden">
                    <div className="flex h-10 w-5 flex-col transition duration-200 group-hover:-translate-y-5">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center">
                        {project.icon ? (
                          <Image
                            src={project.icon}
                            alt=""
                            width={20}
                            height={20}
                            className="h-5 w-5 object-contain"
                          />
                        ) : (
                          <Globe className="h-5 w-5" />
                        )}
                      </span>

                      <span className="flex h-5 w-5 shrink-0 items-center justify-center">
                        {project.locked ? (
                          <Lock className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          <ArrowUpRight className="h-5 w-5" />
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
