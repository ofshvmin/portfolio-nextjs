import { navLinks, companyInfo } from "@/lib/data"
import Link from "next/link"
import { PiGithubLogo, PiLinkedinLogo } from "react-icons/pi"
import ThemeToggle from "./theme-toggle"

/**
 * Two zones instead of a four-column link farm: who this is and how to reach
 * me on the left, the site's own navigation and settings on the right.
 */
export default function Footer() {
  return (
    <footer className="mt-24 border-t border-brand-border sm:mt-32">
      <div className="mx-auto grid w-full max-w-[64rem] gap-12 px-6 py-14 sm:grid-cols-12 sm:gap-8">
        <div className="sm:col-span-5">
          <p className="font-display text-xl font-semibold tracking-display-tight">
            <span className="text-brand-text-primary">Danko</span>
            <span className="text-brand-accent">Dev</span>
          </p>
          <p className="measure-tight mt-3 text-sm leading-relaxed text-brand-text-secondary">
            Custom software for businesses that need it built right and kept
            running. Operated by Daniel Mathews from the Finger Lakes region of
            New York.
          </p>

          <div className="mt-6 flex flex-col gap-1.5 text-sm">
            <a
              href={`mailto:${companyInfo.email}`}
              className="w-fit rounded-inner text-brand-accent transition-colors duration-200 hover:text-brand-accent-hover"
            >
              {companyInfo.email}
            </a>
            <p className="text-brand-text-muted">{companyInfo.location}</p>
          </div>

          <div className="mt-5 flex items-center gap-4">
            <a
              href={companyInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="rounded-inner text-xl text-brand-text-muted transition-colors duration-200 hover:text-brand-text-primary"
            >
              <PiGithubLogo />
            </a>
            <a
              href={companyInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
              className="rounded-inner text-xl text-brand-text-muted transition-colors duration-200 hover:text-brand-text-primary"
            >
              <PiLinkedinLogo />
            </a>
          </div>
        </div>

        <nav aria-label="Footer" className="sm:col-span-3">
          <h2 className="font-mono text-[0.6875rem] uppercase tracking-label text-brand-text-muted">
            Pages
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-inner text-brand-text-secondary transition-colors duration-200 hover:text-brand-text-primary"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sm:col-span-4">
          <h2 className="font-mono text-[0.6875rem] uppercase tracking-label text-brand-text-muted">
            Theme
          </h2>
          <div className="mt-4">
            <ThemeToggle />
          </div>
        </div>
      </div>

      <div className="border-t border-brand-border">
        <div className="mx-auto flex w-full max-w-[64rem] flex-col gap-2 px-6 py-5 text-xs text-brand-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular">
            &copy; {new Date().getFullYear()} {companyInfo.name}
          </p>
          <Link
            href="/privacy"
            className="w-fit rounded-inner transition-colors duration-200 hover:text-brand-text-primary"
          >
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  )
}
