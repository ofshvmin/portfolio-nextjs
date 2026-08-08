"use client"

import SectionHeading from "@/components/section-heading"
import TechStack from "@/components/tech-stack"
import { motion, useReducedMotion } from "framer-motion"

const principles = [
  {
    title: "Ship early, iterate often",
    text: "I deliver working software fast, then refine it against real feedback instead of assumptions. You see the thing running long before it is finished.",
  },
  {
    title: "Say where it stands",
    text: "You always know what is done, what is next, and what is blocked. No jargon, no surprises, no black boxes between you and the work.",
  },
  {
    title: "Build it to last",
    text: "Clean architecture, tested code, and documentation written so that handing the project to someone else — including a future you — is uneventful.",
  },
]

export default function AboutPageContent() {
  const shouldReduceMotion = useReducedMotion()

  const rise = (delay: number) => ({
    initial: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : 20,
    },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.55,
      delay: shouldReduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  })

  return (
    <main className="mx-auto w-full max-w-[64rem] px-6">
      <section className="mb-24 sm:mb-32">
        <motion.div {...rise(0)}>
          <SectionHeading as="h1" eyebrow="About">
            One developer, accountable for the whole thing
          </SectionHeading>
        </motion.div>

        {/*
          Prose on the left at a real measure, the practice's facts pinned to a
          narrower right column — the page's two readers get different entry
          points into the same section.
        */}
        <div className="grid gap-12 sm:grid-cols-12 sm:gap-10">
          <motion.div
            className="space-y-5 leading-relaxed text-brand-text-secondary sm:col-span-7"
            {...rise(0.1)}
          >
            <p>
              DankoDev is a solo software practice in the Finger Lakes region of
              New York, operated by Daniel Mathews. I build custom web
              applications, mobile apps, and business websites for companies
              that need software they can depend on.
            </p>
            <p>
              Before this I worked in financial services, including roles at
              Goldman Sachs and BNY Mellon. That work ran on complex operations,
              data-driven decisions, and delivery under real consequence — and
              it is where the rigor in how I build comes from.
            </p>
            <p>
              I work best with businesses that have a clear problem and want one
              person to own the solution end to end: architecture and design
              through deployment and the support that follows.
            </p>
          </motion.div>

          <motion.dl
            className="h-fit space-y-4 border-t border-brand-border pt-6 sm:col-span-4 sm:col-start-9"
            {...rise(0.18)}
          >
            {[
              ["Practice", "DankoDev, LLC — solo"],
              ["Based in", "Finger Lakes region, NY"],
              ["Engagements", "End to end, no handoff"],
              ["Prior work", "Goldman Sachs, BNY Mellon"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="font-mono text-[0.6875rem] uppercase tracking-label text-brand-text-muted">
                  {label}
                </dt>
                <dd className="mt-1 text-sm text-brand-text-primary">{value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </section>

      <section className="mb-24 sm:mb-32">
        <SectionHeading eyebrow="Approach">How I work</SectionHeading>

        {/*
          Three ruled rows rather than three equal cards. Equal columns imply the
          items are alternatives to choose between; these are commitments to
          read in order.
        */}
        <ol className="border-t border-brand-border">
          {principles.map((item, index) => (
            <motion.li
              key={item.title}
              className="grid gap-x-8 gap-y-2 border-b border-brand-border py-7 sm:grid-cols-12"
              initial={{
                opacity: shouldReduceMotion ? 1 : 0,
                y: shouldReduceMotion ? 0 : 16,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.5,
                delay: shouldReduceMotion ? 0 : index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              viewport={{ once: true, margin: "-60px" }}
            >
              <span
                aria-hidden
                className="tabular font-mono text-xs text-brand-text-muted sm:col-span-1"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-xl font-semibold tracking-tight text-brand-text-primary sm:col-span-4">
                {item.title}
              </h3>
              <p className="leading-relaxed text-brand-text-secondary sm:col-span-7">
                {item.text}
              </p>
            </motion.li>
          ))}
        </ol>
      </section>

      <TechStack />
    </main>
  )
}
