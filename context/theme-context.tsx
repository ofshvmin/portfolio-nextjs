"use client"

import React, { createContext, useCallback, useContext, useEffect, useState } from "react"

/** What the visitor chose. `system` defers to the operating system. */
export type ThemePreference = "light" | "dark" | "system"

/** What is actually painted right now. */
type ResolvedTheme = "light" | "dark"

type ThemeContextType = {
  preference: ThemePreference
  resolved: ResolvedTheme
  setPreference: (next: ThemePreference) => void
  mounted: boolean
}

const ThemeContext = createContext<ThemeContextType | null>(null)

const LIGHT_QUERY = "(prefers-color-scheme: light)"

/**
 * Dark stays the shipped default: only an explicit system *light* preference
 * flips it. A system with no expressed preference resolves dark.
 */
function resolve(preference: ThemePreference): ResolvedTheme {
  if (preference !== "system") return preference
  if (typeof window === "undefined") return "dark"
  return window.matchMedia(LIGHT_QUERY).matches ? "light" : "dark"
}

function apply(theme: ResolvedTheme) {
  document.documentElement.classList.toggle("dark", theme === "dark")
}

export default function ThemeContextProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [preference, setPreferenceState] = useState<ThemePreference>("system")
  const [resolved, setResolved] = useState<ResolvedTheme>("dark")
  const [mounted, setMounted] = useState(false)

  const setPreference = useCallback((next: ThemePreference) => {
    setPreferenceState(next)

    if (next === "system") {
      window.localStorage.removeItem("theme")
    } else {
      window.localStorage.setItem("theme", next)
    }

    const nextResolved = resolve(next)
    setResolved(nextResolved)
    apply(nextResolved)
  }, [])

  useEffect(() => {
    const stored = window.localStorage.getItem("theme")
    const initial: ThemePreference =
      stored === "light" || stored === "dark" ? stored : "system"

    setPreferenceState(initial)
    setResolved(resolve(initial))
    setMounted(true)
  }, [])

  // While following the system, track it live rather than only at load.
  useEffect(() => {
    if (preference !== "system") return

    const media = window.matchMedia(LIGHT_QUERY)
    const onChange = () => {
      const next = resolve("system")
      setResolved(next)
      apply(next)
    }

    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [preference])

  return (
    <ThemeContext.Provider
      value={{ preference, resolved, setPreference, mounted }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)

  if (context === null) {
    throw new Error("useTheme must be used within a ThemeContextProvider")
  }

  return context
}
