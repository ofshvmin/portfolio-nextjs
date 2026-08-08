import Link from "next/link"

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label="DankoDev — home"
      className="rounded-inner font-display text-lg font-semibold tracking-display-tight sm:text-xl"
    >
      <span className="text-brand-text-primary">Danko</span>
      <span className="text-brand-accent">Dev</span>
    </Link>
  )
}
