"use client"

import { servicesData } from "@/lib/data"
import { motion, useReducedMotion } from "framer-motion"
import Link from "next/link"
import SectionHeading from "./section-heading"
import { PiArrowRight } from "react-icons/pi"

export default function ServicesOverview() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="mb-24 w-full sm:mb-32">
      <SectionHeading eyebrow="Services">What I build, and for whom</SectionHeading>

      {/*
        A ruled, numbered list rather than a grid of equal cards. The service
        lines are a sequence to read down, not four parallel products to
        compare, and the row layout lets each description run to a real measure.
      */}
      <ol className="border-t border-brand-border">
        {servicesData.map((service, index) => (
          <motion.li
            key={service.title}
            className="group border-b border-brand-border"
            initial={{
              opacity: shouldReduceMotion ? 1 : 0,
              y: shouldReduceMotion ? 0 : 16,
            }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.5,
              delay: shouldReduceMotion ? 0 : index * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true, margin: "-60px" }}
          >
            <div className="grid gap-x-8 gap-y-3 py-7 transition-colors duration-300 sm:grid-cols-12 sm:py-8">
              <span
                aria-hidden
                className="tabular font-mono text-xs text-brand-text-muted transition-colors duration-300 group-hover:text-brand-accent sm:col-span-1"
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3 className="font-display text-xl font-semibold tracking-tight text-brand-text-primary sm:col-span-4">
                {service.title}
              </h3>

              <p className="text-brand-text-secondary sm:col-span-7">
                {service.description}
              </p>
            </div>
          </motion.li>
        ))}
      </ol>

      <div className="mt-8">
        <Link
          href="/services"
          className="group inline-flex items-center gap-2 rounded-inner font-medium text-brand-accent transition-colors duration-200 hover:text-brand-accent-hover"
        >
          What each engagement includes
          <PiArrowRight
            aria-hidden
            className="text-base transition-transform duration-200 ease-spring group-hover:translate-x-1"
          />
        </Link>
      </div>
    </section>
  )
}
