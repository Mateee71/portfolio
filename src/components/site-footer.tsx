"use client"

import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import { GithubLogo, LinkedinLogo, XLogo } from "@phosphor-icons/react"
import { socialLinks } from "@/data/social-links"

export function SiteFooter() {
  const reduceMotion = useReducedMotion()

  const socialIcons = {
    linkedin: LinkedinLogo,
    x: XLogo,
    github: GithubLogo,
  }

  return (
    <footer className="px-5 pb-8 pt-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="relative h-[300px] overflow-hidden rounded-xl bg-[#202122] px-6 pt-10 md:h-[360px] md:px-10 md:pt-14 lg:h-[435px] lg:px-12 lg:pt-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
        >
          <div className="relative z-10 flex flex-col gap-14">
            <a href="#home" className="flex items-center gap-2 font-semibold">
              <img src="/KM.svg" alt="KM logo" className="h-4 w-auto" />
              <span>Kovács.</span>
            </a>

            <div className="flex items-center gap-4">
              {socialLinks.map((link) => {
                const Icon = socialIcons[link.icon]

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    aria-label={link.label}
                    className="text-muted-foreground transition hover:text-foreground"
                  >
                    <Icon size={22} weight="regular" />
                  </a>
                )
              })}
            </div>
          </div>

          <motion.div className="pointer-events-none absolute inset-x-6 bottom-[-30px] select-none md:inset-x-8 md:bottom-[-80px] lg:bottom-[-100px]"
            variants={{
              hidden: reduceMotion ? { y: 0, opacity: 1 } : { y: 260, opacity: 0.2 },
              visible: { y: 0, opacity: 1 },
            }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="/assets/images/kovacs.svg"
              alt="Kovacs watermark"
              width={1400}
              height={260}
              className="h-auto w-full"
              loading="eager"
              priority={false}
            />
          </motion.div>
        </motion.div>

        <div className="flex min-h-16 flex-wrap items-center gap-x-2 gap-y-1 px-3 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">© 2026 Kovács.</span>
          <span>
            All rights reserved. Content on this site is protected by copyright.
          </span>
        </div>
      </div>
    </footer>
  )
}