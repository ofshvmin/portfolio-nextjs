"use client"

import { technologiesData } from "@/lib/data"
import SectionHeading from "./section-heading"
import { motion, useReducedMotion } from "framer-motion"

/**
 * A ruled index rather than a field of chips. Twenty-one bordered boxes read as
 * a badge collection; four labelled rows read as a working inventory.
 */
export default function TechStack() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="mb-24 w-full sm:mb-32">
      <SectionHeading eyebrow="Stack">What I work in</SectionHeading>

      <dl className="border-t border-brand-border">
        {technologiesData.map((group, index) => (
          <motion.div
            key={group.label}
            className="grid gap-x-8 gap-y-2 border-b border-brand-border py-6 sm:grid-cols-12"
            initial={{
              opacity: shouldReduceMotion ? 1 : 0,
              y: shouldReduceMotion ? 0 : 14,
            }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.45,
              delay: shouldReduceMotion ? 0 : index * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true, margin: "-40px" }}
          >
            <dt className="font-mono text-[0.6875rem] uppercase tracking-label text-brand-text-muted sm:col-span-3">
              {group.label}
            </dt>
            <dd className="flex flex-wrap gap-x-3 gap-y-1.5 text-brand-text-primary sm:col-span-9">
              {group.items.map((item, itemIndex) => (
                <span key={item}>
                  {item}
                  {itemIndex < group.items.length - 1 && (
                    <span aria-hidden className="pl-3 text-brand-text-muted">
                      /
                    </span>
                  )}
                </span>
              ))}
            </dd>
          </motion.div>
        ))}
      </dl>
    </section>
  )
}
