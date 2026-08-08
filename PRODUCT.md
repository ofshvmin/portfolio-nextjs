# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two primary audiences arrive with different jobs, and the site serves both:

**1. Business owners and operators — local/upstate NY and early-stage startups.**
Small-to-mid businesses in the Finger Lakes region and surrounding upstate NY who
need software but have no in-house engineering, plus founders and small product
teams who need a technical partner to build and ship v1 or extend a team already
in motion. They arrive without a vocabulary for evaluating engineers. They are
deciding whether one person can be trusted to own a project end-to-end, and
whether that person will still be reachable in six months.

**2. Recruiters, hiring managers, and contract brokers.**
Evaluating Daniel Mathews personally as an engineer for a role or contract
engagement. They arrive skimming for stack depth, shipped work, and evidence
that the code is real. Their read is fast and comparative.

These audiences want opposite things from the same page: audience 1 needs
reassurance and plain language, audience 2 needs technical specificity and
proof of range. Future work must serve both without diluting either into
generic middle ground.

## Product Purpose

DankoDev, LLC is a solo software studio based in the Finger Lakes region of New
York, operated by Daniel Mathews. It builds custom web applications, mobile
applications, business websites, and provides technical consulting.

The website exists to produce two outcomes, both confirmed as primary:

- **Inbound contact form submissions** from businesses who found the site cold
  or through search, and who need to be sold from a standing start.
- **Proof of capability** for contract and employment opportunities, where the
  site functions as evidence rather than persuasion.

Success is measured by qualified contact form submissions and by the site
holding up under a skeptical technical read.

## Positioning

A solo practitioner who owns the entire engagement — architecture, design,
implementation, deployment, and ongoing support — with a prior career in
financial services operations (Goldman Sachs, BNY Mellon) behind the technical
work.

The defensible part is not the stack; the stack is commodity. It is the
combination of *single-owner accountability* (no account manager, no handoff,
no ticket queue between the client and the person writing the code) with
*operational rigor learned in high-stakes finance* — complex operations,
data-driven decisions, and delivery under real consequence. A neighboring
freelance developer can copy the service list. They cannot truthfully copy the
finance-operations background, and an agency cannot truthfully copy the
single-owner accountability.

**Applications, not just websites.** A second positioning fact the site currently
under-sells: the practice builds *custom applications* — native mobile apps
(React Native, iOS and Android), full-stack products with real backends (auth,
databases, APIs, business logic), and internal business tools such as dashboards
and admin panels that a company runs its operations on. This is a materially
different offer from "someone who makes websites," and it is the capability that
separates DankoDev from the local web-design market it will most often be
compared against. Future work should not let the marketing-site framing swallow
it.

## Operating Context

- Clients engage through a contact form at `/contact`, which sends mail via
  Resend to `info@dankodev.com`. This is currently the only conversion path on
  the site.
- The site is a Next.js 14 App Router application deployed on Vercel, with
  Vercel Analytics active.
- Prospective clients typically arrive with a problem stated in business terms,
  not technical ones, and no existing engineering relationship to compare against.
- Engagements span architecture and design through deployment and ongoing
  support; the studio is positioned as an end-to-end owner, not a staff
  augmentation resource.

## Capabilities and Constraints

**Confirmed service lines** (four, as published):
Custom Web Applications · Mobile Applications (React Native, iOS + Android) ·
Business Websites · Technical Consulting.

**Confirmed technical range** (published tech list): HTML, CSS, JavaScript,
TypeScript, React, React Native, Next.js, Astro, Node.js, Python, FastAPI, Git,
Tailwind, Prisma, MongoDB, PostgreSQL, GraphQL, Docker, AWS, Vercel,
Framer Motion.

**Constraints:**
- Solo capacity. Everything the site promises must be deliverable by one person.
  Copy implying a staffed team is a factual overstatement (see Brand Commitments).
- Dark theme is the default; a light theme exists and persists via `localStorage`.
  Both must remain fully designed, not one as an afterthought.
- The contact form is the single conversion path. It is load-bearing and its
  reliability is a product concern, not just an implementation detail.

**Confirmed work taxonomy.** Work divides along *engagement type*, not along
"professional versus personal." Three categories, and the public work set should
express them:

1. **Client engagements** — paid work delivered for an external client.
   Currently Chemung Speedrome and Very Important Pickles.
2. **Studio products** — self-directed products built by the practice with the
   intent to monetize. Currently Grimoire. Monetization is *pending*; the work
   is real, the revenue is not yet, and nothing may imply otherwise.
3. **App store builds** — native mobile applications shipped to the iOS and
   Android stores. One build is **in progress toward submission** and none has
   shipped yet. This category needs a place in the design before it has an
   occupant; it must not be represented as populated until something launches.

An older collaborative project (NewsLingo) sits outside all three: it is dormant,
was built with two other developers, and carries no monetization intent. It is
evidence of collaborative range only, and should never be framed as a studio
product.

**Explicitly undecided:**
- Pricing, engagement models, retainer structure, and availability are not
  published anywhere and have not been decided. Do not invent them.
- No service-level, response-time, or support-duration commitment has been made.
  Do not publish one.
- The name, launch date, and store listing of the in-progress mobile build are
  not established here. Do not invent a product name or a ship date.

## Brand Commitments

- **Name:** DankoDev, LLC. Founder and sole operator: Daniel Mathews.
- **Voice — binding correction:** DankoDev is a **solo practice** and future copy
  speaks as **"I"**, not "we." The current site copy contradicts this: the hero
  says "a team that understands your goals" and the about page says "We build…"
  alongside "Our founder brings a background…". This is a confirmed overstatement
  that future work must correct, not preserve or extend. Owning the solo framing
  is a positioning asset here — clients buying single-owner accountability should
  see it stated plainly.
- **Location:** Finger Lakes Region, NY. A real differentiator for audience 1 and
  worth keeping visible.
- **Contact:** `info@dankodev.com`. GitHub `github.com/ofshvmin`,
  LinkedIn `linkedin.com/in/daniel-g-mathews`.
- Transactional mail sends from `noreply@dankodev.com` via a configured Resend
  account.

## Evidence on Hand

**Paid client engagements — confirmed, nameable, and linkable with permission:**

- **Chemung Speedrome** — `chemungspeedrome.com`. Finger Lakes short-track
  racetrack. Race schedules, results, driver standings, sponsor showcases, custom
  admin dashboard. Astro, TypeScript, Tailwind, Vercel. Screenshot at
  `public/chemungspeedrome.png`. The strongest local-business proof point.
- **Very Important Pickles** — `veryimportantpickles.com`. Miami multidisciplinary
  advisory practice. Statically prerendered editorial site, serverless contact
  form, content architecture across five practice areas. Astro 5, TypeScript,
  Tailwind, Resend, Vercel. Screenshot at `public/veryimportantpickles.png`.

**Studio product — self-directed, active, monetization pending:**

- **Grimoire** — MTG Commander deck builder with AI-powered generation, synergy
  analysis, combo detection, playtest simulation, multi-format import, and
  budget-upgrade suggestions. React, TypeScript, FastAPI, Python, MongoDB,
  Fly.io. This is the practice's strongest full-stack engineering proof and an
  active product being built toward monetization. It is **not** a hobby project
  and must not be framed as one. It currently lives at an auto-generated
  `*.vercel.app` preview domain, which reads as unfinished to a technical
  evaluator.

**App store build — in progress, nothing shipped:**

- One native mobile build is underway toward store submission. No name, listing,
  screenshot, or ship date is established. There is **no shipped mobile evidence
  of any kind**, while the services page actively sells Mobile Applications. That
  gap is real and must be closed by shipping, never by implication.

**Collaborative work — real and shipped, but neither client work nor a product:**

- **NewsLingo** — language-learning platform with on-demand word translation.
  Built with two other developers, and **dormant**. Evidence of collaborative
  range only. Carries no monetization intent and must never be grouped with
  studio products. Note that its description is currently the last sentence a
  visitor reads on `/work`, and it disclaims sole ownership on a site whose
  central pitch is single-owner accountability.

**Absences that must never be filled with invention:**

- **No testimonials or client quotes exist.** Do not write, imply, paraphrase, or
  design a placeholder for one. If a testimonial section is ever built, it stays
  empty until real words arrive.
- **No metrics or outcome data exist** — no traffic figures, load times, revenue
  impact, hours saved, or adoption numbers. Do not fabricate or estimate them.
- **No press, awards, certifications, or partner badges exist.**
- **No client logos** beyond the two named engagements above.
- **No shipped app store listing, install count, or store rating exists.** The
  in-progress build may be described as in progress, and only once it is real
  enough to name. No mockup may be presented as a shipped app.
- **No revenue, user counts, or traction figures exist for Grimoire.** "Active
  product" is the ceiling of what can be claimed.
- Live sites and screenshots are the complete proof set. Design must be strong
  enough to carry credibility without borrowed authority.

## Product Principles

1. **Two readers, one page, no mush.** Every surface must work for a
   non-technical business owner and a skeptical technical evaluator at once.
   Solve this with layering — plain-language surface, technical depth available
   on demand — never by averaging the two into vague copy.

2. **Solo is the pitch, not the apology.** Single-owner accountability is what
   an agency cannot offer. State it directly. Never inflate scale to seem safer.

3. **The work is the only proof.** With no testimonials, metrics, or logos, the
   projects and the site's own execution carry the entire credibility burden.
   This site is itself a portfolio piece and is read as a work sample.

4. **Never manufacture credibility.** No invented quotes, numbers, clients, or
   commitments. An honest absence beats a fabricated proof point, and audience 2
   detects the difference immediately.

5. **The contact form is the product.** It is the only conversion path. Its
   reliability, clarity, and recovery behavior outrank any decorative concern.

## Accessibility & Inclusion

No formal standard has been adopted as a product requirement. One commitment
already exists consistently in the implementation and must not regress: every
animated surface honors `prefers-reduced-motion` via Framer Motion's
`useReducedMotion`, collapsing entrance offsets and opacity fades rather than
merely shortening them. Both color themes must meet contrast requirements on
their own terms.
