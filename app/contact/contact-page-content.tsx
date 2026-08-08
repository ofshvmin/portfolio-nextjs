"use client"

import SectionHeading from "@/components/section-heading"
import ContactForm from "@/components/contact-form"
import { companyInfo } from "@/lib/data"
import { motion, useReducedMotion } from "framer-motion"
import { PiEnvelopeSimple, PiGithubLogo, PiLinkedinLogo, PiMapPin } from "react-icons/pi"

export default function ContactPageContent() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <main className="mx-auto w-full max-w-[64rem] px-6">
      <section className="mb-24 sm:mb-32">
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
            eyebrow="Contact"
            lede="Describe the problem in whatever terms you have — business or technical. I read every message myself."
          >
            Start a project
          </SectionHeading>
        </motion.div>

        <div className="grid gap-12 sm:grid-cols-12 sm:gap-12">
          <div className="sm:col-span-7">
            <ContactForm />
          </div>

          {/*
            The direct channels sit beside the form rather than beneath it, so
            anyone who would rather not fill in a form never has to scroll past
            one to find an address.
          */}
          <aside className="sm:col-span-4 sm:col-start-9">
            <h2 className="font-mono text-[0.6875rem] uppercase tracking-label text-brand-text-muted">
              Or reach me directly
            </h2>

            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <PiEnvelopeSimple
                  aria-hidden
                  className="mt-0.5 shrink-0 text-base text-brand-text-muted"
                />
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="rounded-inner text-brand-accent transition-colors duration-200 hover:text-brand-accent-hover"
                >
                  {companyInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-brand-text-secondary">
                <PiMapPin
                  aria-hidden
                  className="mt-0.5 shrink-0 text-base text-brand-text-muted"
                />
                {companyInfo.location}
              </li>
              <li className="flex items-start gap-3">
                <PiLinkedinLogo
                  aria-hidden
                  className="mt-0.5 shrink-0 text-base text-brand-text-muted"
                />
                <a
                  href={companyInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-inner text-brand-text-secondary transition-colors duration-200 hover:text-brand-text-primary"
                >
                  LinkedIn
                </a>
              </li>
              <li className="flex items-start gap-3">
                <PiGithubLogo
                  aria-hidden
                  className="mt-0.5 shrink-0 text-base text-brand-text-muted"
                />
                <a
                  href={companyInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-inner text-brand-text-secondary transition-colors duration-200 hover:text-brand-text-primary"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </main>
  )
}
