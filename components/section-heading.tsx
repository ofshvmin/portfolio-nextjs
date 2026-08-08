import React from "react"

type SectionHeadingProps = {
  children: React.ReactNode
  /** A small mono label above the heading — the section's index, not a second title. */
  eyebrow?: string
  /** Optional supporting line, constrained to a reading measure. */
  lede?: React.ReactNode
  as?: "h1" | "h2"
}

/**
 * Left-aligned and set in sentence case. Section headings anchor the left edge
 * of the column so the page has a spine to read down, rather than a stack of
 * centered blocks with no shared alignment.
 */
export default function SectionHeading({
  children,
  eyebrow,
  lede,
  as: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <div className="mb-10 sm:mb-12">
      {eyebrow && (
        <p className="mb-3 font-mono text-[0.6875rem] uppercase tracking-label text-brand-text-muted">
          {eyebrow}
        </p>
      )}
      <Tag
        className={
          Tag === "h1"
            ? "font-display text-[2.5rem] font-semibold leading-[1.05] tracking-display-tight text-brand-text-primary sm:text-5xl lg:text-6xl"
            : "font-display text-[1.75rem] font-semibold leading-[1.15] tracking-display-tight text-brand-text-primary sm:text-[2rem] lg:text-4xl"
        }
      >
        {children}
      </Tag>
      {lede && (
        <p className="measure mt-4 text-lg leading-relaxed text-brand-text-secondary">
          {lede}
        </p>
      )}
    </div>
  )
}
