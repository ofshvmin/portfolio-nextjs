"use client"

import { useTheme, type ThemePreference } from "@/context/theme-context"
import { PiDesktop, PiMoon, PiSun } from "react-icons/pi"
import clsx from "clsx"

const options: { value: ThemePreference; label: string; icon: React.ReactNode }[] =
  [
    { value: "light", label: "Light", icon: <PiSun aria-hidden /> },
    { value: "dark", label: "Dark", icon: <PiMoon aria-hidden /> },
    { value: "system", label: "System", icon: <PiDesktop aria-hidden /> },
  ]

/**
 * A three-way preference rather than a sun/moon flip: "system" is the default
 * and the honest answer for most visitors, and it cannot be expressed by a
 * two-state switch. Lives in the footer with the other site settings, so
 * nothing floats over the content.
 */
export default function ThemeToggle() {
  const { preference, setPreference, mounted } = useTheme()

  return (
    <fieldset className="inline-flex items-center gap-1 rounded-full border border-brand-border bg-brand-surface p-1">
      <legend className="sr-only">Color theme</legend>
      {options.map((option) => {
        // Before hydration no option is marked, so the server and client agree
        // on markup and no wrong state flashes.
        const selected = mounted && preference === option.value

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setPreference(option.value)}
            aria-pressed={selected}
            title={`${option.label} theme`}
            className={clsx(
              "inline-flex min-h-[2rem] items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[0.6875rem] uppercase tracking-label transition-colors duration-200",
              selected
                ? "bg-brand-surface-elevated text-brand-text-primary"
                : "text-brand-text-muted hover:text-brand-text-primary"
            )}
          >
            {option.icon}
            {/*
              The labels only appear where there is room for all three. Below
              that the icons carry it, with the accessible name on the button.
            */}
            <span className="sr-only lg:not-sr-only">{option.label}</span>
          </button>
        )
      })}
    </fieldset>
  )
}
