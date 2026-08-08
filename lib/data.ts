import chemungSpeedrome from "@/public/chemungspeedrome.png"
import newsLingo from "@/public/newslingo.png"
import veryImportantPickles from "@/public/veryimportantpickles.png"
import grimoire from "@/public/grimoire.png"
import type { NavLink, Service, Project } from "./types"

export const navLinks: NavLink[] = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Work", href: "/work" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
]

export const servicesData: Service[] = [
  {
    title: "Custom Web Applications",
    description:
      "Full-stack web applications shaped around how your business actually operates. Internal tools, admin dashboards, and customer-facing platforms, built on modern frameworks and cloud infrastructure that will hold up as you grow.",
    icon: "code",
    features: [
      "React & Next.js frontends",
      "REST & GraphQL APIs",
      "Database design & integration",
      "Cloud deployment & CI/CD",
    ],
  },
  {
    title: "Mobile Applications",
    description:
      "Cross-platform mobile apps with native performance. I build for iOS and Android from a single React Native codebase, which cuts both the cost and the time it takes to get into the stores.",
    icon: "smartphone",
    features: [
      "React Native development",
      "iOS & Android deployment",
      "Push notifications & offline support",
      "App Store submission",
    ],
  },
  {
    title: "Business Websites",
    description:
      "Fast, polished websites that establish your online presence. Static-first architecture means lightning-fast load times, strong SEO, and low hosting costs.",
    icon: "globe",
    features: [
      "Marketing & landing pages",
      "Content management systems",
      "SEO optimization",
      "Analytics integration",
    ],
  },
  {
    title: "Technical Consulting",
    description:
      "Guidance for teams facing a technical decision they will have to live with. I help you choose a stack, architect for the scale you actually expect, and set engineering practices your team can keep.",
    icon: "lightbulb",
    features: [
      "Architecture review",
      "Technology selection",
      "Performance audits",
      "Team workflow optimization",
    ],
  },
]

/**
 * TWO FIELDS STILL NEED REAL VALUES — see PRODUCT.md "Evidence on Hand".
 *
 * 1. `year`: omitted on every project below. The card drops the segment until a
 *    confirmed year is filled in. Do not guess one.
 * 2. `narrative`: the problem / approach / outcome sentences. Where absent, the
 *    expanded card falls back to the full description and stack.
 *
 * The in-progress App Store build has no entry here yet: it needs a screenshot
 * in /public and a real title first. Add it with `category: "app-store"` and
 * `status: "in-progress"`, and never give it a liveUrl until it ships.
 */
export const projectsData: Project[] = [
  {
    title: "Chemung Speedrome",
    category: "client",
    role: "Sole developer",
    status: "live",
    summary:
      "The official site for a Finger Lakes short-track racetrack — schedules, results, and standings the track updates itself.",
    description:
      "Official website for a Finger Lakes short-track racetrack. Features race schedules, results, driver standings, sponsor showcases, and a custom admin dashboard.",
    tags: ["Astro", "TypeScript", "Tailwind", "Vercel"],
    imageUrl: chemungSpeedrome,
    imageOrientation: "landscape",
    githubUrl: "https://github.com/ofshvmin/racetrack-spa",
    liveUrl: "https://chemungspeedrome.com",
    featured: true,
  },
  {
    title: "Very Important Pickles",
    category: "client",
    role: "Sole developer",
    status: "live",
    summary:
      "An editorial marketing site for a Miami advisory practice, spanning five practice areas.",
    description:
      "Marketing website for a multidisciplinary advisory and execution practice based in Miami. Statically prerendered editorial site with a serverless contact form, organized content architecture across five practice areas, and a warm, editorial design system.",
    tags: ["Astro 5", "TypeScript", "Tailwind CSS", "Resend", "Vercel"],
    imageUrl: veryImportantPickles,
    imageOrientation: "landscape",
    liveUrl: "https://veryimportantpickles.com",
    featured: true,
  },
  {
    title: "Grimoire",
    category: "product",
    role: "Sole developer",
    status: "live",
    summary:
      "A full-stack Magic: The Gathering deck builder that turns a card collection into a complete, legal Commander deck.",
    description:
      "Full-stack Magic: The Gathering Commander deck builder with AI-powered deck generation. Users import their card collection, select a commander, and get a complete legal deck with synergy analysis, combo detection, mana probability calculations, and natural-language AI deck briefs powered by Claude. Features multi-format import, playtest simulation, and budget-upgrade suggestions.",
    tags: [
      "React",
      "TypeScript",
      "Tailwind",
      "FastAPI",
      "Python",
      "MongoDB",
      "Fly.io",
      "Vercel",
    ],
    imageUrl: grimoire,
    imageOrientation: "landscape",
    githubUrl: "https://github.com/ofshvmin/mtg-deckbuilder",
    liveUrl: "https://mtg-deckbuilder-bice.vercel.app",
    featured: false,
  },
  {
    title: "NewsLingo",
    category: "collaboration",
    role: "With two other developers",
    status: "live",
    summary:
      "A language-learning platform that serves foreign-language news articles with on-demand word translation.",
    description:
      "Interactive language learning platform serving foreign language news articles with on-demand word translation. Built in collaboration with two other developers.",
    tags: ["React", "Node.js", "MongoDB"],
    imageUrl: newsLingo,
    imageOrientation: "landscape",
    githubUrl: "https://github.com/ofshvmin/newsLingo-front-end",
    liveUrl: "https://news-lingo.netlify.app/",
    featured: false,
  },
]

/**
 * The same published stack, grouped by the job each tool does. Grouping is what
 * makes the list readable to a technical evaluator scanning for depth rather
 * than counting logos.
 */
export const technologiesData = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "HTML", "CSS"],
  },
  {
    label: "Interface",
    items: [
      "React",
      "React Native",
      "Next.js",
      "Astro",
      "Tailwind",
      "Framer Motion",
    ],
  },
  {
    label: "Server & data",
    items: [
      "Node.js",
      "FastAPI",
      "Prisma",
      "GraphQL",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    label: "Delivery",
    items: ["AWS", "Vercel", "Docker", "Git"],
  },
] as const

export const companyInfo = {
  name: "DankoDev, LLC",
  email: "info@dankodev.com",
  location: "Finger Lakes Region, NY",
  github: "https://github.com/ofshvmin",
  linkedin: "https://www.linkedin.com/in/daniel-g-mathews",
} as const
