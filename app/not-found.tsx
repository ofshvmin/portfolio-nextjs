import Link from "next/link"
import { navLinks } from "@/lib/data"
import { PiArrowRight } from "react-icons/pi"

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-[64rem] px-6">
      <section className="mb-24 sm:mb-32">
        <p className="tabular font-mono text-[0.6875rem] uppercase tracking-label text-brand-text-muted">
          Error 404
        </p>

        <h1 className="mt-6 max-w-[16ch] font-display text-[2.5rem] font-semibold leading-[1.05] tracking-display-tight text-brand-text-primary sm:text-5xl lg:text-6xl">
          That page isn&apos;t here.
        </h1>

        <p className="measure mt-6 text-lg leading-relaxed text-brand-text-secondary">
          The link may be out of date, or the address may have a typo in it.
          Everything on the site is one click away below.
        </p>

        <nav aria-label="Site sections" className="mt-12 max-w-[40rem]">
          <ul className="border-t border-brand-border">
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-brand-border">
                <Link
                  href={link.href}
                  className="group flex items-center justify-between gap-4 py-4 text-brand-text-primary transition-colors duration-200 hover:text-brand-accent"
                >
                  <span className="font-display text-lg font-medium tracking-tight">
                    {link.name}
                  </span>
                  <PiArrowRight
                    aria-hidden
                    className="text-base text-brand-text-muted transition-all duration-200 ease-spring group-hover:translate-x-1 group-hover:text-brand-accent"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>
    </main>
  )
}
