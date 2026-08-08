"use client"

import { motion, useReducedMotion } from "framer-motion"
import Link from "next/link"
import { companyInfo } from "@/lib/data"

export default function CtaBanner() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.section
      className="on-accent-panel relative mb-24 w-full overflow-hidden rounded-panel bg-brand-accent-solid px-8 py-12 shadow-panel-lift sm:mb-32 sm:px-12 sm:py-14"
      initial={{
        opacity: shouldReduceMotion ? 1 : 0,
        y: shouldReduceMotion ? 0 : 24,
      }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{ once: true, margin: "-80px" }}
    >
      {/*
        An off-center radial keeps the accent panel from reading as a flat
        rectangle of color, and matches the page's single light direction.
      */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          background:
            "radial-gradient(30rem 18rem at 82% -20%, #fff 0%, transparent 65%)",
        }}
      />

      <div className="relative grid gap-8 sm:grid-cols-12 sm:items-end">
        <div className="sm:col-span-7">
          <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-display-tight text-brand-on-accent sm:text-4xl">
            Tell me what you need built.
          </h2>
          <p className="mt-4 max-w-[46ch] leading-relaxed text-brand-on-accent/85">
            Describe the problem in whatever terms you have. I&apos;ll come back
            with what it would take to solve it.
          </p>
        </div>

        <div className="flex flex-col items-start gap-3 sm:col-span-5 sm:items-end">
          <Link
            href="/contact"
            className="inline-flex min-h-[2.875rem] items-center rounded-full bg-brand-on-accent px-7 py-3 font-medium text-brand-accent-solid transition-all duration-200 hover:opacity-90 active:translate-y-px"
          >
            Start a project
          </Link>
          <a
            href={`mailto:${companyInfo.email}`}
            className="rounded-inner font-mono text-[0.6875rem] uppercase tracking-label text-brand-on-accent/80 transition-colors duration-200 hover:text-brand-on-accent"
          >
            or {companyInfo.email}
          </a>
        </div>
      </div>
    </motion.section>
  )
}
