import type { Metadata } from "next"
import Link from "next/link"
import { companyInfo } from "@/lib/data"
import { PiArrowLeft } from "react-icons/pi"

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What the DankoDev website collects, why, and how to have it removed.",
}

/**
 * A plain description of what this site actually does with data — written from
 * the code, not from a template. Keep it in sync when the contact flow,
 * analytics, or stored preferences change.
 */
export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-[64rem] px-6">
      <article className="mb-24 max-w-[46rem] sm:mb-32">
        <p className="font-mono text-[0.6875rem] uppercase tracking-label text-brand-text-muted">
          Privacy
        </p>

        <h1 className="mt-6 font-display text-[2.25rem] font-semibold leading-[1.05] tracking-display-tight text-brand-text-primary sm:text-[2.75rem] lg:text-5xl">
          What this site collects
        </h1>

        <div className="measure mt-10 space-y-10 leading-relaxed text-brand-text-secondary">
          <section>
            <h2 className="font-display text-xl font-semibold tracking-tight text-brand-text-primary">
              The contact form
            </h2>
            <p className="mt-3">
              When you submit the form on the contact page, the email address
              and message you type are sent to {companyInfo.email} through
              Resend, the email service this site uses to deliver mail. Nothing
              else is attached to that message, and it is not added to a mailing
              list, sold, or shared. Replies come from a person, not a system.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold tracking-tight text-brand-text-primary">
              Traffic measurement
            </h2>
            <p className="mt-3">
              The site uses Vercel Analytics to count page views and see which
              pages people read. It does not set advertising cookies, does not
              build a profile of you, and does not follow you to other sites.
              That is why there is no cookie banner here — there are no tracking
              cookies to consent to.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold tracking-tight text-brand-text-primary">
              Your theme preference
            </h2>
            <p className="mt-3">
              If you choose a light or dark theme, that choice is saved in your
              own browser&apos;s local storage so the site remembers it next
              time. It never leaves your device. Clearing your browser data
              removes it.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold tracking-tight text-brand-text-primary">
              Removing your information
            </h2>
            <p className="mt-3">
              Email {companyInfo.email} and ask, and any message you have sent
              will be deleted from the inbox. No account exists to close and no
              other record is kept.
            </p>
          </section>
        </div>

        <Link
          href="/"
          className="group mt-14 inline-flex items-center gap-2 rounded-inner font-medium text-brand-accent transition-colors duration-200 hover:text-brand-accent-hover"
        >
          <PiArrowLeft
            aria-hidden
            className="text-base transition-transform duration-200 ease-spring group-hover:-translate-x-1"
          />
          Back to the site
        </Link>
      </article>
    </main>
  )
}
