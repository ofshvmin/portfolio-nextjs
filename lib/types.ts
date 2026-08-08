import { StaticImageData } from "next/image"

export type NavLink = {
  name: string
  href: string
}

export type Service = {
  title: string
  description: string
  icon: string
  features: string[]
}

/**
 * How the work was engaged. Drives the card's provenance line and, later, how
 * the work page groups its sets. See PRODUCT.md "Confirmed work taxonomy".
 */
export type ProjectCategory =
  | "client"
  | "product"
  | "app-store"
  | "collaboration"

/** `in-progress` work has no live URL and must never read as shipped. */
export type ProjectStatus = "live" | "in-progress"

/** Portrait artifacts (phone screens) get a taller band than landscape ones. */
export type ProjectOrientation = "landscape" | "portrait"

/**
 * The three sentences the expanded card reveals. Optional: where it is absent
 * the card falls back to the full description, so a project ships before its
 * copy is written.
 */
export type ProjectNarrative = {
  problem: string
  approach: string
  outcome: string
}

export type Project = {
  title: string
  category: ProjectCategory
  /** Who built it. "Sole developer" on everything but collaborative work. */
  role: string
  /** Omitted until a real year is confirmed; the card drops the segment. */
  year?: string
  /** Short line shown while collapsed. Falls back to `description`. */
  summary?: string
  description: string
  narrative?: ProjectNarrative
  tags: readonly string[]
  imageUrl: StaticImageData | null
  imageOrientation?: ProjectOrientation
  status?: ProjectStatus
  githubUrl?: string
  liveUrl?: string
  featured: boolean
}
