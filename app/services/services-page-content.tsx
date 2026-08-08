"use client"

import { servicesData } from "@/lib/data"
import SectionHeading from "@/components/section-heading"
import ServiceEntry from "@/components/service-entry"
import CtaBanner from "@/components/cta-banner"
import { motion, useReducedMotion } from "framer-motion"

export default function ServicesPageContent() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <main className="mx-auto w-full max-w-[64rem] px-6">
      <section className="mb-20 sm:mb-24">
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
            eyebrow="Services"
            lede="Four lines of work, all of them delivered by the same person who scoped them. Every engagement is shaped around what you actually need built."
          >
            What I take on
          </SectionHeading>
        </motion.div>

        <div className="border-b border-brand-border">
          {servicesData.map((service, index) => (
            <ServiceEntry key={service.title} service={service} index={index} />
          ))}
        </div>
      </section>

      <CtaBanner />
    </main>
  )
}
