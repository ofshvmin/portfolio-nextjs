import "./globals.css"
import type { Metadata } from "next"
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google"
import Header from "@/components/header"
import { Toaster } from "react-hot-toast"
import Footer from "@/components/footer"
import ThemeContextProvider from "@/context/theme-context"
import { Analytics } from "@vercel/analytics/react"

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
})

const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
})

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://dankodev.com"),
  title: {
    default: "DankoDev — custom software, built and owned end to end",
    template: "%s | DankoDev",
  },
  description:
    "DankoDev, LLC builds custom web applications, mobile apps, and business websites from the Finger Lakes region of New York. One developer, start to finish.",
  keywords: [
    "custom software development",
    "web application development",
    "React Native",
    "Next.js",
    "Finger Lakes",
    "upstate New York",
  ],
  authors: [{ name: "Daniel Mathews" }],
  creator: "Daniel Mathews",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://dankodev.com",
    siteName: "DankoDev",
    title: "DankoDev — custom software, built and owned end to end",
    description:
      "Custom web applications, mobile apps, and business websites from the Finger Lakes region of New York. One developer, start to finish.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DankoDev — custom software, built and owned end to end",
    description:
      "Custom web applications, mobile apps, and business websites from the Finger Lakes region of New York.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`dark ${display.variable} ${body.variable} ${mono.variable}`}
    >
      <head>
        {/*
          Resolves the theme before first paint. An explicit stored choice wins;
          otherwise the operating system decides, and dark remains the default
          for anyone whose system expresses no light preference.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('theme');
                  var light = stored === 'light' ||
                    (stored !== 'dark' &&
                      window.matchMedia('(prefers-color-scheme: light)').matches);
                  document.documentElement.classList.toggle('dark', !light);
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="grain relative bg-brand-background font-sans text-brand-text-primary antialiased">
        <div aria-hidden className="ambient" />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-overlay focus:rounded-inner focus:bg-brand-accent-solid focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-brand-on-accent"
        >
          Skip to content
        </a>

        <ThemeContextProvider>
          <Header />
          {/*
            `tabIndex={-1}` is what makes the skip link actually move focus —
            without it the browser scrolls but the next Tab resumes at the top.
          */}
          <div id="main" tabIndex={-1} className="pt-28 outline-none sm:pt-36">
            {children}
          </div>
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: "var(--color-surface)",
                color: "var(--color-text-primary)",
                border: "1px solid var(--color-border)",
                fontSize: "0.9rem",
              },
            }}
          />
          <Footer />
        </ThemeContextProvider>
        <Analytics />
      </body>
    </html>
  )
}
