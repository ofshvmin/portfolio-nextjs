"use client"

import { motion, useReducedMotion } from "framer-motion"
import Link from "next/link"
import { servicesData, companyInfo } from "@/lib/data"
import { PiArrowRight } from "react-icons/pi"

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()

  // Staggered entry: each element carries the same motion, offset in time.
  const rise = (delay: number) => ({
    initial: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : 24,
    },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.6,
      delay: shouldReduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  })

  return (
    <section className="mb-24 w-full sm:mb-32">
      <motion.p
        className="font-mono text-[0.6875rem] uppercase tracking-label text-brand-text-muted"
        {...rise(0)}
      >
        {companyInfo.name} — {companyInfo.location}
      </motion.p>

      <motion.h1
        className="mt-6 max-w-[18ch] font-display text-[2.5rem] font-semibold leading-[1.02] tracking-display-tight text-brand-text-primary sm:text-[3.25rem] lg:text-[4.5rem]"
        {...rise(0.08)}
      >
        I build the software your business runs on.
      </motion.h1>

      {/*
        Asymmetric split: the argument holds the left two thirds, the scope of
        work sits in a narrower right column and starts lower down the page.
      */}
      <div className="mt-12 grid gap-10 sm:mt-16 sm:grid-cols-12 sm:gap-12">
        <motion.div className="sm:col-span-7" {...rise(0.16)}>
          <p className="measure text-lg leading-relaxed text-brand-text-secondary">
            Web applications, mobile apps, and business websites — architected,
            built, deployed, and supported by one developer. No account manager,
            no handoff, no queue between you and the person writing the code.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href="/work"
              className="inline-flex min-h-[2.875rem] items-center rounded-full bg-brand-accent-solid px-7 py-3 font-medium text-brand-on-accent shadow-panel transition-all duration-200 hover:bg-brand-accent-hover hover:shadow-panel-lift active:translate-y-px active:shadow-panel"
            >
              See the work
            </Link>

            {/*
              A text link rather than a second bordered button — two competing
              buttons make neither one the answer.
            */}
            <Link
              href="/contact"
              className="group inline-flex min-h-[2.875rem] items-center gap-2 rounded-inner font-medium text-brand-accent transition-colors duration-200 hover:text-brand-accent-hover"
            >
              Start a project
              <PiArrowRight
                aria-hidden
                className="text-base transition-transform duration-200 ease-spring group-hover:translate-x-1"
              />
            </Link>
          </div>
        </motion.div>

        <motion.div className="sm:col-span-4 sm:col-start-9" {...rise(0.24)}>
          <h2 className="font-mono text-[0.6875rem] uppercase tracking-label text-brand-text-muted">
            What I build
          </h2>
          <ul className="mt-4 divide-y divide-brand-border border-t border-brand-border">
            {servicesData.map((service) => (
              <li
                key={service.title}
                className="py-2.5 text-sm text-brand-text-secondary"
              >
                {service.title}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
