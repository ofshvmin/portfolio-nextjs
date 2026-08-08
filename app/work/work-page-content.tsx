"use client"

import { projectsData } from "@/lib/data"
import Project from "@/components/project"
import type { Project as ProjectType } from "@/lib/types"
import { motion, useReducedMotion } from "framer-motion"

/**
 * One structural cut: work someone paid for, and work built independently.
 * The finer taxonomy (studio product vs collaboration) is carried per-card by
 * the provenance line, so no zone ever bundles NewsLingo with a studio product.
 */
const clientWork = projectsData.filter((p) => p.category === "client")
const independentWork = projectsData.filter((p) => p.category !== "client")

export default function WorkPageContent() {
  const shouldReduceMotion = useReducedMotion()
  const hasWork = projectsData.length > 0

  return (
    <main className="flex flex-col items-center px-4">
      <div className="mb-20 w-full max-w-[56rem] sm:mb-28">
        <motion.header
          className="mb-16 text-center"
          initial={{
            opacity: shouldReduceMotion ? 1 : 0,
            y: shouldReduceMotion ? 0 : 20,
          }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-brand-text-primary sm:text-6xl">
            Work
          </h1>
          <p className="mx-auto mt-6 max-w-[52ch] text-lg text-brand-text-secondary">
            Client engagements, studio products, and earlier collaborative
            work. Each card names how it was engaged and my role on it.
          </p>
        </motion.header>

        {hasWork ? (
          <div className="flex flex-col gap-20 sm:gap-28">
            <ProjectGroup label="Client engagements" projects={clientWork} />
            <ProjectGroup label="Independent work" projects={independentWork} />
          </div>
        ) : (
          <p className="rounded-lg border border-brand-border bg-brand-surface p-8 text-center text-brand-text-secondary">
            Project write-ups are on their way. In the meantime, the fastest
            way to see whether I can help is to tell me what you need built.
          </p>
        )}
      </div>
    </main>
  )
}

/**
 * A zone marker, not a headline. The cards are loud; this is quiet wayfinding
 * that tells a skimmer which of these were paid engagements.
 */
function ProjectGroup({
  label,
  projects,
}: {
  label: string
  projects: ProjectType[]
}) {
  if (projects.length === 0) return null

  return (
    <section>
      <h2 className="mb-8 border-b border-brand-border pb-3 text-sm font-medium uppercase tracking-[0.12em] text-brand-text-secondary">
        {label}
      </h2>
      <div className="flex flex-col gap-12">
        {projects.map((project) => (
          <Project key={project.title} {...project} />
        ))}
      </div>
    </section>
  )
}
