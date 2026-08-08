"use client"

import { motion, useReducedMotion } from "framer-motion"
import { navLinks } from "@/lib/data"
import Link from "next/link"
import { usePathname } from "next/navigation"
import clsx from "clsx"
import Logo from "./logo"

export default function Header() {
  const pathname = usePathname()
  const shouldReduceMotion = useReducedMotion()

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  }

  const entrance = shouldReduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 } }
    : { initial: { y: -80, opacity: 0 }, animate: { y: 0, opacity: 1 } }

  return (
    <header className="relative z-chrome">
      <motion.div
        className="fixed left-1/2 top-0 h-[4.5rem] w-full -translate-x-1/2 border-b border-brand-border bg-brand-surface/80 shadow-chrome backdrop-blur-md sm:top-6 sm:h-[3.5rem] sm:w-[44rem] sm:rounded-full sm:border"
        initial={{ ...entrance.initial, x: "-50%" }}
        animate={{ ...entrance.animate, x: "-50%" }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      />

      <nav
        aria-label="Primary"
        className="fixed left-1/2 top-0 flex h-[4.5rem] w-full -translate-x-1/2 items-center justify-between px-4 sm:top-6 sm:h-[3.5rem] sm:w-[44rem] sm:px-5"
      >
        <motion.div {...entrance} transition={{ duration: 0.4, delay: 0.05 }}>
          <Logo />
        </motion.div>

        <motion.ul
          className="flex items-center gap-0.5 text-[0.8125rem] font-medium text-brand-text-muted sm:gap-1 sm:text-[0.875rem]"
          {...entrance}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          {navLinks.map((link) => {
            const active = isActive(link.href)

            return (
              <li key={link.href} className="relative">
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={clsx(
                    "relative flex items-center justify-center rounded-inner px-2 py-2 transition-colors duration-200 hover:text-brand-text-primary sm:px-3",
                    active && "text-brand-text-primary"
                  )}
                >
                  {link.name}

                  {/*
                    A drawn rule rather than a filled pill: it marks the route
                    without spending a whole tinted surface on it, and the
                    shared layoutId lets it travel between routes.
                  */}
                  {active && (
                    <motion.span
                      aria-hidden
                      layoutId="activeRoute"
                      className="absolute -bottom-0.5 left-2 right-2 h-[2px] rounded-full bg-brand-accent sm:left-3 sm:right-3"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 34 }
                      }
                    />
                  )}
                </Link>
              </li>
            )
          })}
        </motion.ul>
      </nav>
    </header>
  )
}
