---
name: DankoDev
description: A dark-first workshop interface where restraint reads as precision and one blue does all the signaling.
colors:
  ground: "#0A0E17"
  bench: "#111827"
  bench-raised: "#1A2235"
  rule: "#1E293B"
  rule-live: "#334155"
  ink: "#F1F5F9"
  ink-secondary: "#94A3B8"
  ink-muted: "#64748B"
  makers-blue: "#3B82F6"
  makers-blue-deep: "#2563EB"
  makers-blue-wash: "#1E3A5F"
typography:
  display:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 500
    lineHeight: 2.25rem
    letterSpacing: "normal"
  title:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 2rem
    letterSpacing: "normal"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "normal"
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.05em"
rounded:
  panel: "0.5rem"
  chip: "0.75rem"
  banner: "1rem"
  full: "9999px"
spacing:
  tight: "0.5rem"
  snug: "0.75rem"
  base: "1rem"
  card: "2rem"
  section: "5rem"
  section-wide: "7rem"
components:
  button-primary:
    backgroundColor: "{colors.makers-blue}"
    textColor: "#FFFFFF"
    rounded: "{rounded.full}"
    padding: "0.75rem 2rem"
  button-primary-hover:
    backgroundColor: "{colors.makers-blue-deep}"
  button-secondary:
    backgroundColor: "{colors.bench}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "0.75rem 2rem"
  button-secondary-hover:
    backgroundColor: "{colors.bench-raised}"
  button-submit:
    backgroundColor: "{colors.makers-blue}"
    textColor: "#FFFFFF"
    rounded: "{rounded.full}"
    height: "3rem"
    width: "8rem"
  input-field:
    backgroundColor: "{colors.bench}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    height: "3.5rem"
    padding: "0 1rem"
  card-panel:
    backgroundColor: "{colors.bench}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "2rem"
  chip-tag:
    backgroundColor: "{colors.bench-raised}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "0.25rem 0.625rem"
  chip-tech:
    backgroundColor: "{colors.bench}"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    padding: "0.75rem 1.25rem"
  nav-bar:
    backgroundColor: "{colors.bench}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.full}"
    height: "3.25rem"
    width: "42rem"
  banner-cta:
    backgroundColor: "{colors.makers-blue}"
    textColor: "#FFFFFF"
    rounded: "{rounded.banner}"
    padding: "3rem 2rem"
---

# Design System: DankoDev

## Overview

**Creative North Star: "The Quiet Workshop"**

This is a bench, not a showroom. The ground is a near-black navy that stays out of
the way; work surfaces sit one tonal step above it; and exactly one blue — applied
by hand, sparingly — marks everything the visitor can act on. The system's
argument is that restraint reads as confidence. A solo practice does not need to
shout across five accent colors to seem substantial; it needs every value on
screen to look chosen rather than defaulted.

The governing adjective is **precise**. That word does more work here than
"minimal" or "clean," which describe absence. Precision describes intent: a 1px
rule that lands exactly where a boundary belongs, a hover state that moves a
measurable amount, a tonal step that is genuinely one step and not a guess.
Where the system is quiet, it is quiet on purpose; where it acts, it acts
decisively. Components are **tactile and confident** — they respond to contact
with real, felt movement rather than a polite color fade.

Dark is the shipped default, not a preference toggle discovered later. The light
theme is a complete, first-class counterpart with its own tonal logic, never a
mechanical inversion. Behind everything sit two large, heavily blurred color
fields that give the page atmospheric depth without introducing a second accent
into the interface itself.

**Key Characteristics:**

- Dark-first, with a fully designed light counterpart — neither is an afterthought
- One accent color, permanently; Maker's Blue is the only hue in the interface
- Depth by tonal layering first, soft ambient shadow second
- A single typeface (Inter) carrying the entire hierarchy through weight and scale
- Motion that reports state and arrival, and always yields to `prefers-reduced-motion`
- Generous vertical rhythm: 5rem between sections on mobile, 7rem from `sm` up

## Colors

A disciplined slate-and-blue palette: cool neutrals doing all the structural work
so a single blue can carry every signal.

**Source of truth:** `app/globals.css` defines both themes as CSS custom
properties (`--color-*`), surfaced through Tailwind as `brand-*` utilities in
`tailwind.config.js`. The frontmatter above mirrors the **dark theme**, which is
the default shipped state. Light-theme counterparts live beside them in the same
`:root` / `.dark` blocks and in `.impeccable/design.json`. Never read a color from
anywhere else.

### Primary

- **Maker's Blue** (`{colors.makers-blue}`): The one hand-applied mark of the
  workshop. It appears on primary buttons, the `Dev` half of the wordmark, active
  service-card icons, the project card's `Visit site` / `View code` links, link
  hovers, and input focus borders. Nowhere else. It always means *this is
  actionable, live, or worth your attention*. Note what it deliberately does
  **not** touch: project technology tags. Those are classification, and giving
  them the accent was the Signal Test violation this system corrected.
- **Maker's Blue Deep** (`{colors.makers-blue-deep}`): The pressed and hovered
  state of the primary. Also the light theme's resting accent — the palette
  darkens the accent in light mode to hold contrast against white surfaces.
- **Maker's Blue Wash** (`{colors.makers-blue-wash}`): A desaturated ground for
  accent-tinted surfaces — currently the active navigation pill. It lets an
  element read as accent-related without spending the full accent.

### Neutral

- **Ground** (`{colors.ground}`): The page floor. Deepest value in the system,
  a navy-leaning near-black rather than a true neutral. Nothing else uses it.
- **Bench** (`{colors.bench}`): The default work surface — cards, inputs, the
  navigation bar, tech chips. One clear step above Ground.
- **Bench Raised** (`{colors.bench-raised}`): The hover and elevated state of a
  work surface. The second and final tonal step; there is no third.
- **Rule** (`{colors.rule}`): The 1px boundary on every panel, input, and
  divider. Present on essentially every surface — boundaries are drawn, not implied.
- **Rule Live** (`{colors.rule-live}`): The same boundary under hover or focus.
  The border brightening *is* the interaction feedback.
- **Ink** (`{colors.ink}`): Headings and primary text. Near-white, never pure white.
- **Ink Secondary** (`{colors.ink-secondary}`): Body copy, descriptions,
  supporting paragraphs. Carries the bulk of the reading.
- **Ink Muted** (`{colors.ink-muted}`): Inactive navigation, placeholders, icon
  rests, the copyright line. The quietest legible tier.

### Named Rules

**The One Blue Rule.** Maker's Blue is the only hue in the interface, in both
themes, permanently. There is no success-green, no warning-amber, no secondary
accent. A state that needs distinguishing is distinguished by tone, weight,
border, or position — not by introducing a color. Adding a second hue is a system
revision, not a component decision.

**The Signal Test.** Before applying the accent, answer: can the visitor act on
this, or is it live? If neither, it is not blue. Accent used as decoration is the
one failure this palette cannot absorb.

**The Two-Step Rule.** Surfaces move Ground → Bench → Bench Raised and stop. A
third tonal step means the layout is nested too deeply; restructure instead of
inventing a value.

## Typography

**Display Font:** Inter (with `ui-sans-serif`, `system-ui`, `sans-serif`)
**Body Font:** Inter — the same face
**Label/Mono Font:** None; labels are Inter with letter-spacing and uppercase

**Character:** One neutral, exceptionally legible grotesque doing every job. The
entire hierarchy is built from weight, size, and spacing rather than contrast
between faces. This is the typographic expression of the Workshop: the same tool
used well at every scale, with the discipline living in how precisely it is set.
Loaded via `next/font` (Latin subset), so it self-hosts and never flashes.

### Hierarchy

- **Display** (700, `clamp(2.25rem, 5vw, 3.75rem)`, 1.25, `-0.025em`): The hero
  statement, one per page at most. Negative tracking is mandatory at this size —
  Inter opens up noticeably above 2rem and needs pulling back in.
- **Headline** (500, 1.875rem, 2.25rem): Section headings. Deliberately *medium*,
  not bold — sections announce themselves without competing with the Display.
  Centered, with 2rem of space beneath.
- **Title** (600, 1.5rem / 1.25rem): Card headings. Semibold at 1.5rem for project
  cards, 1.25rem for service cards. Always Ink.
- **Body** (400, 1.125rem, 1.625): Paragraphs and descriptions, set in Ink
  Secondary. Constrained to `max-w-xl` (36rem) under the hero and `max-w-3xl`
  (48rem) in long-form sections — roughly 65–75 characters.
- **Label** (400, 0.6875rem, `0.05em`, uppercase): Project technology tags only.
  The smallest type in the system; uppercase and tracked so it reads as a
  classification, not as prose. It sits at 11px rather than lower — below that
  the tracking stops helping and the tag stops being readable at arm's length.

### Named Rules

**The One Face Rule.** Inter carries everything. Hierarchy comes from weight
(400 / 500 / 600 / 700), size, and tracking. A second family is not a styling
choice available at the component level.

**The Tracking-Follows-Scale Rule.** Tighten as type grows, open as it shrinks.
Display takes `-0.025em`; Label takes `+0.05em`; body sits at normal. Optical
size, not a decorative flourish.

## Layout

Everything is a **centered single column** with per-section maximum widths — there
is no page-level grid. Sections stack in a flex column, each choosing its own
measure: 48rem for reading (hero, about, contact), 56rem for project cards,
38rem for the contact form, 53rem for the tech chip field, 56rem for the CTA
banner, 64rem for the footer. The measure is chosen by content type, which is why
the page reads as composed rather than as a template.

**Vertical rhythm** is the system's most consistent measurement: `5rem` between
sections on mobile, `7rem` from `sm` (640px) up. This single interval, repeated,
is what makes the page feel unhurried. The body carries `7rem` / `9rem` of top
padding to clear the fixed navigation.

**Responsive behavior** breaks almost entirely at `sm` (640px), Tailwind's default:

- Navigation converts from a full-width square-cornered bar to a floating 42rem
  pill inset 1.5rem from the top
- Project cards switch from stacked text-over-nothing to a horizontal 20rem-tall
  layout with the screenshot absolutely positioned off the card edge, alternating
  side by `group-even`
- Hero actions go from stacked full-width to a centered row
- Service and approach cards move from one column to two and three respectively

Horizontal padding is a flat `1rem` at the page level; internal card padding runs
`1.5rem`–`2rem`.

### Named Rules

**The Measure-Per-Section Rule.** Each section sets its own max-width from its
content type. Do not normalize the page to one container width; the varying
measure is deliberate.

## Elevation & Depth

**Tonal layering leads; shadow supports.** Depth is built primarily by moving a
surface up the Ground → Bench → Bench Raised ramp and drawing a 1px Rule around
it. Shadows are ambient and soft — they suggest that a panel is sitting slightly
off the ground, never that it is floating dramatically above it. In dark mode the
tonal step does nearly all the work and shadow is barely perceptible; in light
mode, where tonal steps compress against white, shadow carries proportionally more.
The border is the constant across both.

Behind the entire page sit two fixed, heavily blurred color fields (`blur: 10rem`,
`31.25rem` tall, `-z-10`) — pale blue and pale indigo in light, deep navy and deep
indigo in dark. These are **atmosphere, not elevation**. They give the ground
depth and color temperature without participating in the component hierarchy, and
they are the one place a hue other than Maker's Blue is permitted, because they
are diffused past the point of reading as a color decision.

### Shadow Vocabulary

- **Panel rest** (`box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)`):
  Project cards at rest.
- **Panel lift** (`box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`):
  Project cards on hover, paired with a Rule Live border change.
- **Chrome float** (`box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.03)`):
  The fixed navigation bar. Deliberately near-invisible; the `backdrop-blur` and
  border do the separating, and the shadow only prevents a hard edge.
- **Deep lift** (`box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25)`):
  Reserved for genuinely detached objects — a phone-shaped artifact floating on
  its band, and the floating theme switch. The only strong shadow in the system.

### Named Rules

**The Border-Is-The-Boundary Rule.** Every panel carries a 1px Rule. Shadow may
be removed from a surface without breaking the system; the border may not.

**The Atmosphere-Stays-Behind Rule.** The blurred background fields never inform a
component color and are never sharpened, animated, or brought above `-z-10`.

## Shapes

A **soft-rectangle and full-pill** language with nothing in between used loosely.
Panels — cards, inputs, textareas — take a `0.5rem` radius: enough to feel
finished, restrained enough to read as a work surface rather than a bubble. Tech
chips step up to `0.75rem`, the CTA banner to `1rem` as it grows.

Anything interactive and self-contained goes **fully round**: primary and
secondary buttons, the submit button, project tag pills, the active-navigation
indicator, the theme switch, and the navigation bar itself from `sm` up. The pill
is the system's signature silhouette, and it is what makes an otherwise
rectilinear layout feel approachable.

The navigation's mobile-to-desktop shape change — square-cornered full-bleed bar
below `sm`, floating pill above it — is intentional: the bar belongs to the screen
edge on mobile and to the page on desktop.

### Named Rules

**The Pill-For-Action Rule.** Fully round means actionable or stateful. Rounded
rectangle means surface. A fully round element that does nothing is a
miscommunication.

## Components

### Buttons

Buttons are **tactile and confident** — they respond to contact with real
movement, not just a color change.

- **Shape:** Fully round (`9999px`)
- **Primary:** Maker's Blue ground, white text, `0.75rem 2rem` padding, medium
  weight. Hover deepens to Maker's Blue Deep and scales to `1.05`.
- **Secondary:** Bench ground with a 1px Rule, Ink text, identical padding and
  radius. Hover brightens the border to Rule Live, lifts the surface to Bench
  Raised, and scales to `1.05`.
- **Hover / Focus:** Both variants scale identically on hover *and* focus, and
  settle to `1.0` on active — press reads as the button accepting the click.
  Focus and hover share treatment, so keyboard navigation is never second-class.
- **Submit (contact form):** A fixed `3rem × 8rem` pill with a paper-plane icon
  that translates up and right on group hover. Scales harder than page buttons
  (`1.10` hover, `1.05` active). Disabled while pending: scale locks to `1.0`,
  opacity drops to `0.65`, and the label is replaced by a spinning
  `border-b-2` ring.

### Chips

- **Project tags:** Bench Raised ground, Ink Secondary text, fully round,
  `0.25rem 0.625rem` padding, Label typography (0.6875rem, uppercase, `+0.05em`).
  Non-interactive — pure classification, so no accent. Measured 6.19:1 in dark
  and 6.92:1 in light.
- **Tech chips:** Bench ground, 1px Rule, Ink text, `0.75rem` radius,
  `0.75rem 1.25rem` padding, 1.125rem type. Larger and quieter than project tags;
  they form a dense wrapped field rather than a list.

### Cards / Containers

- **Corner Style:** `0.5rem`
- **Background:** Bench, hovering to Bench Raised on service cards
- **Shadow Strategy:** Panel rest → Panel lift on hover (see Elevation & Depth)
- **Border:** 1px Rule, brightening to Rule Live on hover. Always present.
- **Internal Padding:** `2rem` for service cards; `1.5rem` for compact panels.
  Project cards pad their text block `1.5rem` on mobile and `2rem` from `sm` up;
  the artifact band itself is unpadded and runs to the card edges.

### Inputs / Fields

- **Style:** Bench ground, 1px Rule, `0.5rem` radius, Ink text, Ink Muted
  placeholder. Email field is `3.5rem` tall; textarea is `13rem`.
- **Focus:** The border becomes Maker's Blue with `outline: none`. The border
  *is* the focus indicator — the only place the accent appears on an input.
- **Constraints:** Email `maxLength=500`, message `maxLength=5000`, both required.

### Navigation

Fixed and always visible. Below `sm`: full-width, `4.5rem` tall, square corners,
flush to the top edge. From `sm`: a `42rem × 3.25rem` floating pill inset
`1.5rem`, horizontally centered. Both states use a translucent Bench background at
80% opacity with `backdrop-blur: 0.5rem` and a 1px Rule.

Links sit at 0.9rem medium in Ink Muted, brightening to Ink on hover. The active
route is marked by a Maker's Blue Wash pill that **animates between routes** via a
shared `layoutId` spring (stiffness 380, damping 30) — the indicator slides rather
than cutting. This is the system's single most distinctive motion moment.

### Signature Component: The Artifact Band

The system's defining pattern, and the one place the work outranks the interface.
A project card leads with the artifact itself: a fixed-ratio band across the full
top of the card, `16/10` for a website and `4/3` for a phone-shaped artifact,
filled edge to edge on a Bench Raised ground with the card's top corners. The
band is the card's largest element by a wide margin — roughly two-thirds of its
height — because on this surface the screenshot *is* the argument.

**The band is a click target.** The whole artifact links to the live site, so the
biggest object on the page is no longer the only inert one. It carries
`aria-hidden` and `tabIndex={-1}`, because the labelled `Visit site` link beside
it already names the same destination; the image takes an empty `alt` in that
state and real alt text when it stands alone.

Beneath it: title, then a single provenance line reading
`Client engagement · Sole developer · 2025` — category, role, and year separated
by middots. That line is where single-owner accountability becomes visible on
every card. Then a summary, tags, and a footer row holding the accent actions
with a `Details` disclosure that expands the card in place.

The card has **no fixed height**. It grows with its content, and its one
authored motion moment is the expansion — an eased height reveal
(`cubic-bezier(0.22, 1, 0.36, 1)`, 320ms) that becomes instant under
`prefers-reduced-motion`. The artifact lifts `1.02` on card hover; nothing else
moves.

**This replaced an earlier offset card** whose screenshot was absolutely
positioned `-10rem` outside the card and alternated sides. That card clipped
roughly 35% of every screenshot against its own `overflow-hidden`, and silently
deleted the links of any project whose description exceeded its fixed `20rem`
height. Do not reintroduce an overhang that the card itself must clip.

## Do's and Don'ts

### Do:

- **Do** read every color through the `brand-*` Tailwind utilities, which resolve
  to the `--color-*` custom properties in `app/globals.css`. That file is the only
  place a color value is authored.
- **Do** design and verify both themes together. Dark is default, but the light
  theme is a designed counterpart with its own accent value (`{colors.makers-blue-deep}`
  rather than `{colors.makers-blue}`), not an inversion.
- **Do** gate every animation behind `useReducedMotion()` and collapse offsets to
  identity — not merely shorten them. Every animated component in the codebase
  already does this; it is a standing commitment.
- **Do** give hover and focus the same visual treatment, as the buttons do
  (`hover:scale-105 focus:scale-105`). Keyboard users get the same affordance.
- **Do** keep the section rhythm at `5rem` / `7rem`. It is the most repeated
  measurement in the system and the main source of its calm.
- **Do** draw a 1px Rule on every panel, and brighten it to Rule Live on hover.
- **Do** pull tracking tighter as type scales up (`-0.025em` at Display).
- **Do** pick a section max-width from the content type rather than defaulting to
  a global container.

### Don't:

- **Don't** use emoji as interface iconography. Icons come from the `react-icons`
  sets already in use — `Fa`, `Bs`, and `Hi`. Emoji renders inconsistently across
  platforms and reads as improvised, which undercuts the precision the system is
  built on.
- **Don't** introduce a second accent hue. One blue, both themes, permanently —
  see The One Blue Rule.
- **Don't** hardcode a hex value in a component. If a needed color does not exist
  as a token, the token layer is what changes.
- **Don't** add a second typeface. Inter carries the full hierarchy through weight
  and scale.
- **Don't** add a third tonal surface step beyond Bench Raised. Deeper nesting is
  a layout problem, not a color problem.
- **Don't** spend the accent on decoration. If the element is not actionable or
  live, it is not blue.
- **Don't** promote the blurred background fields above `-z-10`, sharpen them, or
  let them inform a component color.
