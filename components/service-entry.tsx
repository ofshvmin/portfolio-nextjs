"use client"

import { motion, useReducedMotion } from "framer-motion"
import clsx from "clsx"
import type { Service } from "@/lib/types"
import {
  PiBracketsCurly,
  PiBrowsers,
  PiCompassTool,
  PiDeviceMobile,
} from "react-icons/pi"

/*
  One icon family, one stroke weight. The metaphors are literal about the
  artifact rather than aspirational — a drafting compass for consulting instead
  of the usual lightbulb.
*/
const iconMap: Record<string, React.ReactNode> = {
  code: <PiBracketsCurly aria-hidden className="text-2xl" />,
  smartphone: <PiDeviceMobile aria-hidden className="text-2xl" />,
  globe: <PiBrowsers aria-hidden className="text-2xl" />,
  lightbulb: <PiCompassTool aria-hidden className="text-2xl" />,
}

/**
 * A zig-zag row, not a card in a grid. Odd entries flip the label block to the
 * right-hand column so the page alternates its weight down the scroll instead
 * of repeating one symmetrical unit four times.
 */
export default function ServiceEntry({
  service,
  index,
}: {
  service: Service
  index: number
}) {
  const shouldReduceMotion = useReducedMotion()
  const flipped = index % 2 === 1

  return (
    <motion.article
      className="border-t border-brand-border py-10 sm:py-14"
      initial={{
        opacity: shouldReduceMotion ? 1 : 0,
        y: shouldReduceMotion ? 0 : 24,
      }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{ once: true, margin: "-60px" }}
    >
      <div className="grid gap-8 sm:grid-cols-12 sm:gap-10">
        <header
          className={clsx(
            "sm:col-span-4",
            flipped ? "sm:order-2 sm:col-start-9 sm:text-right" : "sm:order-1"
          )}
        >
          <div
            className={clsx(
              "flex items-center gap-3",
              flipped && "sm:justify-end"
            )}
          >
            <span className="text-brand-accent">{iconMap[service.icon]}</span>
            <span className="tabular font-mono text-[0.6875rem] uppercase tracking-label text-brand-text-muted">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <h2 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-display-tight text-brand-text-primary">
            {service.title}
          </h2>
        </header>

        <div
          className={clsx(
            "sm:col-span-7",
            flipped ? "sm:order-1 sm:col-start-1" : "sm:order-2 sm:col-start-6"
          )}
        >
          <p className="measure leading-relaxed text-brand-text-secondary">
            {service.description}
          </p>

          {/*
            The feature list starts at the same offset in every entry, so the
            scan down the page lands on a consistent baseline.
          */}
          <ul className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
            {service.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-sm text-brand-text-secondary"
              >
                <span
                  aria-hidden
                  /* Optically nudged: a 1px bar centers low against cap height. */
                  className="mt-[0.6em] h-px w-3 shrink-0 bg-brand-accent"
                />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.article>
  )
}
