---
name: DankoDev
description: A warm, paper-and-clay workshop interface where left-aligned type carries the hierarchy and a single desaturated accent marks everything actionable.
colors:
  ground: "#14120F"
  bench: "#1C1916"
  bench-raised: "#262220"
  rule: "#302A26"
  rule-live: "#463E38"
  ink: "#F4F0EB"
  ink-secondary: "#ADA49B"
  ink-muted: "#8A8179"
  clay: "#E27A4B"
  clay-hover: "#EE9068"
  clay-wash: "#3A2317"
  on-clay: "#1A100A"
typography:
  display:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.14em"
    textTransform: "uppercase"
rounded:
  panel: "0.875rem"
  inner: "0.5rem"
  tag: "3px"
  full: "9999px"
spacing:
  tight: "0.5rem"
  base: "1rem"
  card: "2rem"
  section: "6rem"
  section-wide: "8rem"
components:
  button-primary:
    backgroundColor: "{colors.clay}"
    textColor: "{colors.on-clay}"
    rounded: "{rounded.full}"
    padding: "0.75rem 1.75rem"
  button-primary-hover:
    backgroundColor: "{colors.clay-hover}"
  link-action:
    textColor: "{colors.clay}"
    icon: "arrow, translates 4px on hover"
  input-field:
    backgroundColor: "{colors.bench}"
    textColor: "{colors.ink}"
    rounded: "{rounded.inner}"
    height: "3.5rem"
  card-project:
    backgroundColor: "{colors.bench}"
    rounded: "{rounded.panel}"
    border: "none"
    shadow: "panel → panel-lift on hover"
  chip-tag:
    backgroundColor: "{colors.bench-raised}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.tag}"
  nav-bar:
    backgroundColor: "{colors.bench} at 80%"
    rounded: "{rounded.full}"
    height: "3.5rem"
    width: "44rem"
  banner-cta:
    backgroundColor: "{colors.clay}"
    textColor: "{colors.on-clay}"
    rounded: "{rounded.panel}"
---

# Design System: DankoDev

## Overview

**Creative North Star: "The Quiet Workshop"**

This is a bench, not a showroom. The ground is a warm off-black that stays out of
the way; work surfaces sit one tonal step above it; and exactly one clay accent —
applied by hand, sparingly — marks everything the visitor can act on. The
system's argument is that restraint reads as confidence. A solo practice does not
need to shout across five accent colors to seem substantial; it needs every value
on screen to look chosen rather than defaulted.

The governing adjective is **precise**. Precision describes intent: a rule that
lands exactly where a boundary belongs, a hover state that moves a measurable
amount, a tonal step that is genuinely one step and not a guess.

The palette is **warm throughout** — the neutrals are tinted toward paper and
ash rather than slate, and the accent is a desaturated clay rather than a
saturated blue. This is deliberate distance from the default blue-on-slate
interface, and it is the single choice that most makes the site look authored.

**Key Characteristics:**

- Dark-first, with a fully designed light counterpart — neither is an afterthought
- One accent color, permanently; clay is the only hue in the interface
- Warm neutrals only. Never mix a cool gray into this palette
- Left-aligned type as the page's spine; centered blocks are the exception
- Three typefaces, each with one job: display, body, and label/mono
- Depth by tonal layering and hue-tinted shadow — borders are used sparingly
- Motion that reports state and arrival, and always yields to `prefers-reduced-motion`

## Colors

**Source of truth:** `app/globals.css` defines both themes as CSS custom
properties (`--color-*`), surfaced through Tailwind as `brand-*` utilities in
`tailwind.config.js`. The frontmatter above mirrors the **dark theme**, the
default shipped state. Never read a color from anywhere else, and never hardcode
a hex value in a component.

### Primary

- **Clay** (`{colors.clay}`): The one hand-applied mark of the workshop. Primary
  buttons, the `Dev` half of the wordmark, the active-route rule, service icons,
  action links, form error states, and input focus borders. Nowhere else. It
  always means *this is actionable, live, or needs your attention*. Note what it
  deliberately does **not** touch: project technology tags. Those are
  classification, not action.
- **Clay Hover** (`{colors.clay-hover}`): The hover and focus state.
- **Clay Wash** (`{colors.clay-wash}`): A desaturated ground for accent-tinted
  surfaces and the ambient background wash.
- **On Clay** (`{colors.on-clay}`): The ink that sits *on* a clay-filled surface.
  In dark mode this is a near-black — dark ink on warm clay is far more legible
  than white and is what keeps the CTA banner from glowing. In light mode it is
  a warm off-white against the deeper light-theme clay.

### Neutral

- **Ground** (`{colors.ground}`): The page floor. A warm near-black, never a
  pure `#000`.
- **Bench** (`{colors.bench}`): The default work surface — cards, inputs, the
  navigation bar. One clear step above Ground.
- **Bench Raised** (`{colors.bench-raised}`): The elevated state and the
  artifact band ground. The second and final tonal step.
- **Rule** / **Rule Live** (`{colors.rule}` / `{colors.rule-live}`): Boundaries
  on lists, dividers, inputs, and section edges — not on every panel.
- **Ink / Ink Secondary / Ink Muted**: Headings, body copy, and the quietest
  legible tier. Ink Muted is pinned to a value that clears 4.5:1 against *both*
  Ground and Bench, because it is used at 11px.

### Named Rules

**The One Accent Rule.** Clay is the only hue in the interface, in both themes,
permanently. No success-green, no warning-amber. A state that needs
distinguishing is distinguished by tone, weight, border, or position. Form
errors use clay, not red — the accent already means *attention here*.

**The Signal Test.** Before applying the accent, answer: can the visitor act on
this, or is it live? If neither, it is not clay.

**The One Temperature Rule.** Every neutral in this system is warm. Introducing
a cool gray — including Tailwind's default `gray-*` and `slate-*` — breaks the
palette more visibly than a wrong value would.

**The Two-Step Rule.** Surfaces move Ground → Bench → Bench Raised and stop.

**The Contrast Floor.** Every text/surface pairing holds at least 4.5:1 in both
themes. `--color-text-muted` in particular has no headroom; changing it requires
re-checking it against Ground *and* Bench.

## Typography

**Display:** Bricolage Grotesque — headlines, card titles, the wordmark.
**Body:** Instrument Sans — all prose and interface text.
**Label / Mono:** JetBrains Mono — eyebrows, metadata, tags, counts, numbers.

All three load through `next/font` (Latin subset), self-hosted, exposed as
`--font-display`, `--font-body`, and `--font-mono` and consumed through the
`font-display` / `font-sans` / `font-mono` Tailwind utilities.

**Character:** Three faces, each doing exactly one job. The display face has
tight apertures and real personality at large sizes; the body face is quieter
and more legible at reading sizes than the display face would be; the mono face
makes labels and metadata read as machine-set classification rather than prose.

### Hierarchy

- **Display** (600, `2.5rem` → `4.5rem`, 1.02, `-0.035em`): The page statement,
  one per page. Negative tracking is mandatory at this size.
- **Headline** (600, `1.75rem` → `2.25rem`): Section headings, left-aligned,
  usually preceded by a mono eyebrow.
- **Title** (600, `1.25rem`–`1.5rem`): Card and row headings.
- **Body** (400, `1.125rem`, 1.625): Prose, constrained by `.measure` (62ch) or
  `.measure-tight` (48ch). Never let a paragraph run the full container.
- **Label** (mono, 400, `0.6875rem`, `+0.14em`, uppercase): Eyebrows, project
  metadata, tags, group counts. The smallest type in the system.

### Named Rules

**The Three-Face Rule.** Display, body, mono. Each has one job. A fourth family
is not a component-level choice.

**The Tracking-Follows-Scale Rule.** Tighten as type grows, open as it shrinks.
Display takes `-0.035em`; Label takes `+0.14em`; body sits at normal.

**The Measure Rule.** Prose is always constrained. `.measure` and
`.measure-tight` exist so this is never re-derived per component.

**The Sentence-Case Rule.** Headings are sentence case. Title Case On Headers is
not part of this system. Only mono labels are uppercase, and they are tracked to
compensate.

**Balance and Pretty.** `h1`–`h4` carry `text-wrap: balance` and `p`/`li` carry
`text-wrap: pretty` globally, so no heading orphans a word.

## Layout

**A single page container with an internal spine.** Every page's `<main>` is
`max-w-[64rem]` with `px-6` and `mx-auto`. Inside it, content is **left-aligned**
against the container's left edge — that shared left edge is what lets the page
read as one column rather than a stack of unrelated centered blocks.

Two constraints sit inside the container:

- **Prose** is limited by `.measure` / `.measure-tight`, never by the container.
- **Project card lists** are limited to `max-w-[52rem]`, because a 16:10
  screenshot band at full container width becomes the tallest object on the page.

**Asymmetry is the default composition.** The 12-column grid is used off-center
deliberately: the hero splits 7 / 4 with a gap, the about page runs prose at 7
against a facts column at 4, the services page alternates its label block left
and right down the scroll. Equal-width card grids are not part of this system.

**Vertical rhythm:** `6rem` between sections on mobile, `8rem` from `sm` up. The
body carries `7rem` / `9rem` of top padding to clear the fixed navigation.

### Named Rules

**The Left-Spine Rule.** Section headings, eyebrows, and body copy anchor the
container's left edge. Centering is reserved for a deliberate exception, not
used as the default.

**The No-Equal-Cards Rule.** A row of three or four equal cards is the pattern
this system replaced. Sequences become ruled numbered lists; parallel content
becomes an asymmetric grid or a zig-zag.

**The Container Rule.** One page container width, `64rem`. Inner constraints are
chosen by content type, but they constrain *within* the container rather than
replacing it.

## Elevation & Depth

**Tonal layering leads; tinted shadow supports; borders are rationed.**

Shadows carry the ground's hue through `--shadow-rgb` rather than neutral black,
and every one of them is lit from the same direction — above, slightly left,
matching the ambient wash.

### Shadow Vocabulary

- **panel**: Cards and buttons at rest.
- **panel-lift**: The hover state, paired with no border change.
- **chrome**: The fixed navigation. Near-invisible; the backdrop blur separates.
- **artifact**: Reserved for genuinely detached objects — a phone-shaped
  artifact floating on its band.

### Atmosphere

Two fixed, `pointer-events-none` layers sit at `-z-10` behind everything:

- **`.ambient`** — a single off-center radial wash in the accent hue plus a
  quieter second radial. One light direction, not two competing blurred fields.
- **`.grain`** — an SVG `feTurbulence` noise overlay at 3.8% (light) / 5% (dark),
  applied to `body::after`. It exists to break the flatness of large empty
  surfaces and must stay below the threshold of reading as a texture.

### Named Rules

**The Border-Is-Not-Automatic Rule.** A panel earns a border when it needs a
drawn boundary — inputs, list dividers, section rules. Project cards carry
none: the surface step plus a tinted shadow does the separating, because
background + border + shadow together is the generic card look this system
avoids.

**The One-Light-Source Rule.** Every shadow in the system is offset the same
direction. A shadow that implies a second light is a bug.

**The Atmosphere-Stays-Behind Rule.** `.ambient` and `.grain` never inform a
component color and are never promoted above `-z-10`.

## Shapes

Containers sit **softer** than the elements nested inside them: panels take
`0.875rem`, inner elements `0.5rem`, and tags a nearly square `3px`. Anything
interactive and self-contained goes **fully round** — buttons, the submit
button, the theme control, and the navigation bar from `sm` up.

### Named Rules

**The Pill-For-Action Rule.** Fully round means actionable. A rounded rectangle
is a surface. A near-square `3px` label is classification. Project tags are
squared precisely so they cannot be mistaken for buttons.

**The Radius-Nests-Inward Rule.** Radius decreases as elements nest. A child
never carries a larger radius than its parent.

## Components

### Buttons and Actions

- **Primary:** Clay ground, On-Clay text, fully round, `panel` shadow lifting to
  `panel-lift` on hover, and `translate-y-px` on press so the click is felt.
- **Action link:** Clay text with a trailing arrow that translates `4px` on
  hover. This replaces the second bordered button — two competing buttons make
  neither one the answer.
- **Focus:** A single global `:focus-visible` rule in `app/globals.css` draws a
  2px clay outline at 3px offset on *every* focusable element. Components do not
  restyle focus; inside a clay-filled panel, `.on-accent-panel` swaps the
  outline to On-Clay so the ring stays visible.

### Navigation

Fixed and always visible. Below `sm`: full-width, `4.5rem`, flush to the top
edge. From `sm`: a `44rem × 3.5rem` floating pill inset `1.5rem`. The active
route is marked by a **2px clay rule** beneath the link that animates between
routes via a shared `layoutId` spring — a drawn mark rather than a filled pill,
which is what keeps it from spending a whole tinted surface on wayfinding.

### Theme Control

A **three-state preference** — Light / Dark / System — living in the footer, not
a floating sun/moon switch over the content. `system` is the default and tracks
`prefers-color-scheme` live via a `matchMedia` listener; dark remains the
resolved default for anyone whose system expresses no light preference. Labels
appear from `lg` up; below that the icons carry it with the accessible name on
the button. State is read before first paint by the inline script in
`app/layout.tsx`, so no wrong theme flashes.

### Forms

Inline validation, reported next to the field that failed. The toast is reserved
for what the client cannot know — a send that failed on the server. Every field
has a visible mono label, `aria-invalid`, and an `aria-describedby` error with
`role="alert"`; the first invalid field takes focus on a failed submit. Errors
are clay-bordered and clay-texted, direct, and in active voice.

### Signature Component: The Artifact Band

The system's defining pattern, and the one place the work outranks the interface.
A project card leads with the artifact itself: a fixed-ratio band across the full
top of the card, `16/10` for a website and `4/3` for a phone-shaped artifact,
filled edge to edge on a Bench Raised ground.

**The band is a click target.** The whole artifact links to the live site. It
carries `aria-hidden` and `tabIndex={-1}`, because the labelled `Visit site` link
beside it already names the same destination; the image takes an empty `alt` in
that state and real alt text when it stands alone.

Beneath it: title, then a mono provenance line reading
`CLIENT ENGAGEMENT · SOLE DEVELOPER`, then a summary at `.measure`, squared
tags, and a footer row holding the accent actions with a `Details` disclosure
that expands the card in place.

The card has **no fixed height** and **no border**. Its one authored motion
moment is the expansion — an eased height reveal (`cubic-bezier(0.22, 1, 0.36,
1)`, 320ms) that becomes instant under `prefers-reduced-motion`. The artifact
lifts `1.02` on card hover; nothing else moves.

**Do not reintroduce an overhang** that the card itself must clip. An earlier
card positioned the screenshot `-10rem` outside its own `overflow-hidden` and
clipped roughly 35% of every image.

## Motion

Entrances are **staggered, never simultaneous**: elements share one rise
(`opacity` + `translateY`, `0.22, 1, 0.36, 1`, 0.5–0.6s) offset by 0.06–0.08s
per sibling. Only `transform` and `opacity` are animated — never `top`, `left`,
`width`, or `height` outside the one measured disclosure reveal.

### Named Rules

**The Reduced-Motion Rule.** Every animated surface reads `useReducedMotion()`
and collapses offsets to identity rather than merely shortening them. This is a
standing commitment and must not regress. `scroll-behavior: smooth` is likewise
disabled under `prefers-reduced-motion`.

## Voice

DankoDev is a **solo practice** and the site speaks as **"I"**, never "we". See
`PRODUCT.md` → Brand Commitments; this is a binding correction, not a preference.

No invented proof. No testimonials, metrics, client logos, pricing, or
response-time commitments appear anywhere, because none exist. See `PRODUCT.md`
→ Evidence on Hand for the complete list of absences that must never be filled
with invention.

Copy is plain and specific. Success messages carry no exclamation mark. Errors
are direct and in active voice — "That address looks incomplete", never "Oops!".

## Do's and Don'ts

### Do:

- **Do** read every color through the `brand-*` utilities, which resolve to the
  `--color-*` properties in `app/globals.css` — the only place a color is authored.
- **Do** design and verify both themes together, and re-check contrast when any
  ink or surface token moves.
- **Do** gate every animation behind `useReducedMotion()` and collapse offsets to
  identity.
- **Do** constrain prose with `.measure` or `.measure-tight`.
- **Do** left-align to the container spine.
- **Do** keep the section rhythm at `6rem` / `8rem`.
- **Do** pull tracking tighter as type scales up.
- **Do** use Phosphor (`react-icons/pi`) for every icon, at one stroke weight.

### Don't:

- **Don't** use emoji as interface iconography.
- **Don't** mix icon families. Phosphor only — not `Fa`, `Bs`, `Hi`, Lucide, or
  Feather. Mixed sets means mixed stroke weights.
- **Don't** introduce a second accent hue, or a cool gray.
- **Don't** hardcode a hex value in a component.
- **Don't** add a fourth typeface.
- **Don't** add a third tonal surface step beyond Bench Raised.
- **Don't** spend the accent on decoration.
- **Don't** build a row of equal cards, a three-tower pricing table, an accordion
  FAQ, or a dot-paginated testimonial carousel. These are the generic patterns
  this system exists to avoid.
- **Don't** restyle focus per component; the global `:focus-visible` rule owns it.
- **Don't** write "we".
