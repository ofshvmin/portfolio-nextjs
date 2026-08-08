"use client"

import { projectsData } from "@/lib/data"
import SectionHeading from "./section-heading"
import Project from "./project"
import Link from "next/link"
import { PiArrowRight } from "react-icons/pi"

export default function FeaturedWork() {
  const featured = projectsData.filter((p) => p.featured)

  return (
    <section className="mb-24 w-full sm:mb-32">
      <SectionHeading
        eyebrow="Selected work"
        lede="Two client engagements, both live. Every card names how the work was engaged and my role on it."
      >
        Sites businesses actually run on
      </SectionHeading>

      {/*
        Narrower than the page container on purpose: at full width a 16:10
        screenshot band becomes the tallest thing on the page.
      */}
      <div className="flex max-w-[52rem] flex-col gap-12">
        {featured.map((project) => (
          <Project key={project.title} {...project} />
        ))}
      </div>

      <div className="mt-10">
        <Link
          href="/work"
          className="group inline-flex items-center gap-2 rounded-inner font-medium text-brand-accent transition-colors duration-200 hover:text-brand-accent-hover"
        >
          All projects
          <PiArrowRight
            aria-hidden
            className="text-base transition-transform duration-200 ease-spring group-hover:translate-x-1"
          />
        </Link>
      </div>
    </section>
  )
}
