"use client"

import { projectsData } from "@/lib/data"
import Project from "@/components/project"
import SectionHeading from "@/components/section-heading"
import type { Project as ProjectType } from "@/lib/types"
import { motion, useReducedMotion } from "framer-motion"
import Link from "next/link"
import { PiArrowRight } from "react-icons/pi"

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
    <main className="mx-auto w-full max-w-[64rem] px-6">
      <div className="mb-24 sm:mb-32">
        <motion.div
          initial={{
            opacity: shouldReduceMotion ? 1 : 0,
            y: shouldReduceMotion ? 0 : 20,
          }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <SectionHeading
            as="h1"
            eyebrow="Work"
            lede="Client engagements, studio products, and earlier collaborative work. Each card names how it was engaged and my role on it."
          >
            Everything shipped so far
          </SectionHeading>
        </motion.div>

        {hasWork ? (
          <div className="flex flex-col gap-20 sm:gap-28">
            <ProjectGroup label="Client engagements" projects={clientWork} />
            <ProjectGroup label="Independent work" projects={independentWork} />
          </div>
        ) : (
          /*
            The empty state is a route back into the conversation, not an
            apology for a missing list.
          */
          <div className="max-w-[52rem] rounded-panel bg-brand-surface p-10 shadow-panel">
            <h2 className="font-display text-xl font-semibold tracking-tight text-brand-text-primary">
              Write-ups are still in progress
            </h2>
            <p className="measure mt-3 leading-relaxed text-brand-text-secondary">
              The fastest way to find out whether I can help is to tell me what
              you need built. I&apos;ll answer with what it would take.
            </p>
            <Link
              href="/contact"
              className="group mt-6 inline-flex items-center gap-2 rounded-inner font-medium text-brand-accent transition-colors duration-200 hover:text-brand-accent-hover"
            >
              Start a project
              <PiArrowRight
                aria-hidden
                className="text-base transition-transform duration-200 ease-spring group-hover:translate-x-1"
              />
            </Link>
          </div>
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
    <section className="max-w-[52rem]">
      <h2 className="mb-8 flex items-baseline justify-between gap-4 border-b border-brand-border pb-3 font-mono text-[0.6875rem] uppercase tracking-label text-brand-text-muted">
        {label}
        <span className="tabular">
          {String(projects.length).padStart(2, "0")}
        </span>
      </h2>
      <div className="flex flex-col gap-12">
        {projects.map((project) => (
          <Project key={project.title} {...project} />
        ))}
      </div>
    </section>
  )
}
