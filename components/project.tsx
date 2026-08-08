"use client"

import React, { useId, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { PiArrowSquareOut, PiCaretDown, PiGithubLogo } from "react-icons/pi"
import type { Project as ProjectType, ProjectCategory } from "@/lib/types"

const categoryLabels: Record<ProjectCategory, string> = {
  client: "Client engagement",
  product: "Studio product",
  "app-store": "App Store build",
  collaboration: "Collaboration",
}

export default function Project({
  title,
  category,
  role,
  year,
  summary,
  description,
  narrative,
  tags,
  imageUrl,
  imageOrientation = "landscape",
  status = "live",
  githubUrl,
  liveUrl,
}: ProjectType) {
  const shouldReduceMotion = useReducedMotion()
  const [expanded, setExpanded] = useState(false)
  const baseId = useId()
  const titleId = `${baseId}-title`
  const detailsId = `${baseId}-details`

  const isPortrait = imageOrientation === "portrait"
  const inProgress = status === "in-progress"
  // The whole artifact is the primary target — the live site is the most
  // credible thing on the card, so it stays one click away at rest.
  const artifactHref = liveUrl ?? githubUrl

  const meta = [categoryLabels[category], role, year].filter(Boolean)

  // When the band itself is a link, the adjacent "Visit site" link already
  // names the destination, so the image is redundant to a screen reader and
  // takes an empty alt. Standing alone, it carries real alt text.
  const artifact = imageUrl ? (
    <Image
      src={imageUrl}
      alt={
        artifactHref
          ? ""
          : `${title} — screenshot of the ${isPortrait ? "app" : "site"} in use`
      }
      quality={90}
      placeholder="blur"
      sizes={
        isPortrait
          ? "(max-width: 640px) 60vw, 20rem"
          : "(max-width: 896px) 100vw, 56rem"
      }
      /*
        Landscape artifacts are absolutely positioned so the band's aspect-ratio
        actually governs the height. With `h-full` in normal flow, a percentage
        height inside an auto-height aspect-ratio box is a cyclic dependency and
        the image's own intrinsic ratio wins instead — an off-ratio screenshot
        would silently resize the band.
      */
      className={
        isPortrait
          ? "h-full w-auto rounded-inner shadow-artifact transition-transform duration-500 ease-spring group-hover:scale-[1.02]"
          : "absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 ease-spring group-hover:scale-[1.02]"
      }
    />
  ) : null

  return (
    <article
      aria-labelledby={titleId}
      /*
        No border. The surface step plus a hue-tinted shadow separates the card
        from the ground — a rule around it as well reads as a default card.
        Sibling rhythm belongs to the group container, not to the card.
      */
      className="group overflow-hidden rounded-panel bg-brand-surface shadow-panel transition-shadow duration-300 hover:shadow-panel-lift"
    >
      {imageUrl && (
        <ArtifactBand
          href={artifactHref}
          isPortrait={isPortrait}
          inProgress={inProgress}
        >
          {artifact}
        </ArtifactBand>
      )}

      <div className="p-6 sm:p-8">
        <h3
          id={titleId}
          className="font-display text-2xl font-semibold tracking-tight text-brand-text-primary"
        >
          {title}
        </h3>

        <p className="mt-2 font-mono text-[0.6875rem] uppercase tracking-label text-brand-text-muted">
          {meta.join(" · ")}
          {inProgress && (
            <>
              {" · "}
              <span className="text-brand-accent">In progress</span>
            </>
          )}
        </p>

        <div id={detailsId}>
          {/*
            With no narrative written yet, expanding swaps the short summary for
            the full description rather than stacking both — otherwise the card
            says nearly the same thing twice.
          */}
          <p className="measure mt-5 leading-relaxed text-brand-text-secondary">
            {expanded && !narrative ? description : summary ?? description}
          </p>

          <AnimatePresence initial={false}>
            {expanded && narrative && (
              <motion.div
                key="narrative"
                initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={
                  shouldReduceMotion ? undefined : { height: 0, opacity: 0 }
                }
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.32,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="overflow-hidden"
              >
                <div className="measure space-y-4 pt-5 leading-relaxed text-brand-text-secondary">
                  <DetailBlock label="Problem" body={narrative.problem} />
                  <DetailBlock label="Approach" body={narrative.approach} />
                  <DetailBlock label="Outcome" body={narrative.outcome} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/*
          Squared labels, not pills. Tags classify; the pill silhouette is
          reserved for things that can be acted on.
        */}
        <ul className="mt-6 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-[3px] bg-brand-surface-elevated px-2 py-1 font-mono text-[0.6875rem] uppercase tracking-label text-brand-text-secondary"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-brand-border pt-2">
          {liveUrl && (
            <ActionLink href={liveUrl} label={`Visit ${title}`}>
              <PiArrowSquareOut aria-hidden className="text-base" />
              Visit site
            </ActionLink>
          )}
          {githubUrl && (
            <ActionLink href={githubUrl} label={`${title} source code`}>
              <PiGithubLogo aria-hidden className="text-base" />
              View code
            </ActionLink>
          )}

          {/*
            A zero-height full-basis spacer forces the toggle onto its own row
            on mobile without making the button itself full-width — a full-bleed
            hit area on a row of short links reads as a form control.
          */}
          <span aria-hidden className="basis-full sm:hidden" />

          <button
            type="button"
            onClick={() => setExpanded((open) => !open)}
            aria-expanded={expanded}
            aria-controls={detailsId}
            className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-inner text-sm font-medium text-brand-text-secondary transition-colors duration-200 hover:text-brand-text-primary active:translate-y-px sm:ml-auto"
          >
            {expanded ? "Less" : "Details"}
            <PiCaretDown
              aria-hidden
              className={`text-xs transition-transform duration-300 ease-spring ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      </div>
    </article>
  )
}

/**
 * The artifact sits in a fixed-ratio band at the top of the card. It is clipped
 * to the band deliberately — nothing overhangs the card, so nothing is lost.
 */
function ArtifactBand({
  href,
  isPortrait,
  inProgress,
  children,
}: {
  href?: string
  isPortrait: boolean
  inProgress: boolean
  children: React.ReactNode
}) {
  // `block` is load-bearing: the band is an <a> in the linked case, and an
  // inline element ignores aspect-ratio, collapsing the band to zero height.
  const shell = `relative w-full overflow-hidden bg-brand-surface-elevated ${
    isPortrait
      ? "flex aspect-[4/3] items-center justify-center py-6"
      : "block aspect-[16/10]"
  }`

  if (!href) {
    return (
      <div className={shell}>
        {children}
        {inProgress && (
          <span className="absolute bottom-3 right-3 rounded-[3px] bg-brand-surface/90 px-2.5 py-1 font-mono text-[0.6875rem] uppercase tracking-label text-brand-text-primary backdrop-blur-sm">
            Not yet released
          </span>
        )}
      </div>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      aria-hidden="true"
      className={`${shell} cursor-pointer`}
    >
      {children}
    </a>
  )
}

function DetailBlock({ label, body }: { label: string; body: string }) {
  return (
    <p>
      <span className="font-semibold text-brand-text-primary">{label}. </span>
      {body}
    </p>
  )
}

function ActionLink({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (opens in a new tab)`}
      className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-inner text-sm font-medium text-brand-accent transition-colors duration-200 hover:text-brand-accent-hover active:translate-y-px"
    >
      {children}
    </a>
  )
}
