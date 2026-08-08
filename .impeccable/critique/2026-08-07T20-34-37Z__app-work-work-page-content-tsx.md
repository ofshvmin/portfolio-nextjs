---
target: app/work
total_score: 16
max_score: 36
na_heuristics: 10
p0_count: 1
p1_count: 2
timestamp: 2026-08-07T20-34-37Z
slug: app-work-work-page-content-tsx
---
Method: dual-agent (A: a038ea124a3ae669e · B: a07d856adaf3a3f05)

Visitor mode: **Experience** — the artifact should lead from the first viewport; the interface recedes.

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 2 | Nav active-pill correctly marks `/work`, but the scroll-linked opacity ramp *misreports* status — a fully loaded card below the fold renders at 0.72 opacity, reading as disabled or still-loading. No image placeholder. |
| 2 | Match System / Real World | 2 | Titles and descriptions are plain English, but tags are raw framework names (`Astro`, `FastAPI`, `Fly.io`) with no translation for a non-technical buyer, and the unlabeled GitHub octocat is undecodable for audience 1. |
| 3 | User Control and Freedom | 2 | Nothing to undo, but nothing to steer — no filter, sort, enlarge, or detail view. Keyboard focus scrolls a card's internal content 53px with no way to reset it. |
| 4 | Consistency and Standards | 2 | Cards are consistent with each other but diverge from DESIGN.md's own written rules (Signal Test, hover=focus parity, "clipped by the viewport not the card"). Even-index cards get a 240px text measure, odd-index 272px. |
| 5 | Error Prevention | 1 | Fixed `sm:h-[20rem]` + `overflow-hidden` with no `line-clamp`, `min-h`, or length guard: a long description in `lib/data.ts` silently deletes the card's links. No build warning, no visual tell. |
| 6 | Recognition Rather Than Recall | 2 | Screenshots aid recognition where they survive, but nothing labels client vs. personal, role, scope, or date. The visitor carries "which of these was a real job?" across four identical panels. |
| 7 | Flexibility and Efficiency | 1 | Scored, not n/a — PRODUCT.md's "two readers, one page" mandate demands layering on exactly this surface. There is one path, one depth, one presentation. No skim layer for the evaluator, no plain layer for the buyer. |
| 8 | Aesthetic and Minimalist Design | 3 | The strongest dimension: restrained palette, one accent, generous 5/7rem rhythm, a real idea in the card. Docked for minimalism crossing into under-informing — 12px body, 9.6px tags, 20px muted icons. |
| 9 | Error Recovery | 1 | The clipping is an undiagnosable error state from the visitor's side: content vanishes with no indication it existed. No broken-image fallback. |
| 10 | Help and Documentation | n/a | A four-item portfolio index has no help system and needs none; Nielsen's H10 (searchable help, contextual guidance, tours) genuinely does not apply to this surface. |
| **Total** | | **16/36** | **Poor (44%)** |

The score is dominated by a single root cause. Fix the P0 and heuristics 5, 9, and 3 all move together.

## Design Specificity Verdict

**The composition is authored for this product. The execution is not — and right now the execution is destroying the product's only asset.**

**LLM assessment.** The offset project card is a genuinely specific idea. "The artifact overhangs its container, alternating side down the page" is the right instinct for a portfolio: it says the work is too big for the frame. The hover choreography — scale 1.05, translate 0.75rem inward, 2° rotation, mirrored by `group-even` — is hand-set, not a library default. An unrelated product could not use this card unchanged.

But the card is clipped by its own `overflow-hidden`, and the signature move never happens. `components/project.tsx:45` puts `overflow-hidden` on the `<article>`; the image at line 103 is positioned `-right-40` to overhang. The card wins. Verified by `elementFromPoint` probing at 1440px: the screenshot returns `IMG` at 2%/20%/50% of its width and `MAIN` at 70%/85%/95%/99% — it stops being paintable exactly at the card's right edge. **Roughly 35% of every screenshot is discarded, at every viewport ≥640px, in both themes.**

The cost, side by side:
- Shipped: `CHEMU|` · `SPEEDROM|` · `ELM CHE|` · `FRIDAY NIGHTS BELON|`
- With `overflow: visible`: `CHEMUNG SPEEDROME` · `ELM CHEVROLET` · `FRIDAY NIGHTS BELONG TO THE SHORT TRACK.`

Very Important Pickles is clipped from the left, leaving `is ever the / kle needs a / rine.` PRODUCT.md principle 3 reads "The work is the only proof." The proof is amputated, and it reads as a rendering bug rather than an intentional crop — on a page PRODUCT.md says "is itself a portfolio piece and is read as a work sample."

**Structural sameness.** Every card is the same card. Chemung Speedrome — PRODUCT.md's "strongest local-business proof point" — gets the same 20rem panel as a weekend MTG deck builder. `projectsData` does order paid work first, which is the right instinct, but nothing surfaces it: no label, no eyebrow, no grouping, no divider. The page resolves PRODUCT.md's explicitly-undecided question by accident, in the direction that serves audience 1 worst.

**Category-interchangeable choices.** The wrapper is generic where the card is not. A centered `text-3xl` "Our Work" over a centered grey subtitle is the block that ships on every agency template on the internet. And the subtitle says **"we've built"** — PRODUCT.md line 108 marks the "we" voice a *binding correction* and a confirmed factual overstatement. The page contradicts the product's most explicit written commitment in its first two elements.

**Missed product character.** The defensible position is single-owner accountability plus operational rigor from high-stakes finance. Neither appears. No role line, no scope, no date, no "designed, built, and deployed by one person." Four projects appear as anonymous output from an unnamed org.

**Deterministic scan.** `detect.mjs` over `app/work`, `components/project.tsx`, `components/featured-work.tsx`, `components/section-heading.tsx`: **exit 0, zero findings.** Re-run with `--no-config` to rule out ignore-rule suppression — identical empty result. The mechanical detector genuinely has nothing to say about this surface; every issue below came from design review or measurement, which is worth knowing about the limits of the automated pass.

**Visual overlays.** None available. The Chrome extension was not connected (`tabs_context_mcp` failed twice with a connection error), so no script injection was attempted and **no overlay exists in your browser.** Assessment A worked around it with a local Playwright run against the real site on :3100; Assessment B fell back to computing contrast from the source tokens in `app/globals.css`. Where the two independently produced the same numbers, they are noted as confirmed below.

## Overall Impression

A strong idea shipped without a final layout pass. The card has a point of view, the palette is disciplined, the reduced-motion handling is better than most production sites — and one CSS property is quietly deleting the evidence the entire page exists to present. The biggest opportunity is not a redesign. It is removing `overflow-hidden`, releasing the height constraint, and then making the page say which of these four projects someone paid for.

## What's Working

**1. The offset card is a real idea, specifically executed.** The alternating `group-even` rhythm, the mirrored hover flipping `-translate-x-3 / -rotate-2` to `translate-x-3 / rotate-2` by parity, and letting the artifact overhang its frame are hand-authored decisions encoding a POV. `shadow-2xl` on the screenshot against `shadow-md` on the card is also correct — DESIGN.md reserves "Deep lift" for genuinely detached objects, and the card obeys. This needs about ten lines of CSS to actually work.

**2. Reduced-motion is honored completely, and verifiably.** Under `prefers-reduced-motion: reduce`, measured `transform: none` and `opacity: 1` on all four cards at load — the scroll-linked ramps collapse to *identity*, not to a shorter duration. That is exactly what PRODUCT.md commits to and rarer than it should be on a scroll-linked animation. Do not let it regress.

**3. The light theme is a designed counterpart, not an inversion.** Rendered at 1440 in light, the page holds on its own tonal logic — accent darkens to `#2563EB`, the card reads as a white work surface, and the description at `#475569` (7.58:1) is *more* legible than dark's `#94A3B8` (6.92:1). Both assessments computed these independently and agree.

## Priority Issues

### [P0] `overflow-hidden` on the card destroys both the screenshots and the links

**What.** `components/project.tsx:45` puts `overflow-hidden` on an `<article>` that also carries a fixed `sm:h-[20rem]`. Two independent failures follow:

- *Images:* the `-right-40` / `-left-40` overhang is clipped by the card, not the viewport. ~35% of every screenshot is discarded at every width ≥640px, in both themes.
- *Links:* content exceeding 320px is silently deleted. Measured `scrollHeight − clientHeight` on the inner column from 640→1920px: **Grimoire overflows by 53px, Very Important Pickles by 15px** (at 640px: 92px and 85px). Grimoire's GitHub *and* live-site links render below the clip edge — invisible and unclickable. VIP has no GitHub link, so its single 20px live-site icon is ~75% clipped to a ~5px sliver.

This is mechanically certain from the source, independent of the browser measurement: `overflow-hidden` plus a fixed height on the same element, with an absolutely-positioned child at `-10rem` and a `h-full` text column.

**Why it matters.** PRODUCT.md: "Live sites and screenshots are the complete proof set." Both halves are being damaged on the page whose only job is to present them. Grimoire is named as "substantial engineering proof for audience 2" and currently offers no reachable evidence at all. A visibly clipped image on a portfolio page reads as incompetence to exactly the audience being courted.

**Fix.** Two changes in `components/project.tsx`:
1. Remove `overflow-hidden` from the `<article>`; move `rounded-lg` onto the image so corners still read; add `overflow-x-clip` to the `<main>` in `work-page-content.tsx` so the overhang clips at the page edge as DESIGN.md describes.
2. `sm:h-[20rem]` → `sm:min-h-[20rem]`, plus `line-clamp-4` on the description. Either alone is insufficient: `min-h` without a clamp lets Grimoire grow to ~373px and break the alternating rhythm; the clamp without `min-h` still truncates.

Between 640px and ~1024px the images are *additionally* clipped by the viewport (at 640px Chemung loses another 143px). Once `overflow-hidden` is gone this becomes the governing constraint — keep the image inset until `lg:`, then let it overhang.

**Suggested command:** `/impeccable adapt components/project.tsx`

### [P1] The accent is inverted — non-interactive tags are blue and fail AA; the only actionable elements are 20px grey icons

**What.** Tag pills render at **9.6px** in `#3B82F6` on `#1E3A5F` — **3.13:1, failing WCAG AA.** Light theme `#2563EB` on `#DBEAFE` is **4.24:1 — also failing.** Both assessments computed these independently and produced identical numbers. The failing combination is DESIGN.md's own `chip-tag` token. Meanwhile the GitHub and live-site anchors — the only interactive elements on the page — are `#64748B` at 20×20px (3.73:1 dark; **2.56:1 in light, failing even large-text AA**), spaced 12px apart, below WCAG 2.2 AA 2.5.8's 24×24 minimum.

**Why it matters.** DESIGN.md's Signal Test: "can the visitor act on this, or is it live? If neither, it is not blue." The card does the exact opposite — spends the accent on classification, withholds it from action. Audience 2 scans the tags, which are the smallest lowest-contrast text on the page; audience 1 doesn't know what an octocat is. "Visit the live site" is the highest-value action available and is rendered as the quietest thing on the card.

**Fix.** Make the `<h3>` a link to `liveUrl`. Replace the icon-only row with labelled targets — `Visit site ↗` and `View code` — in Maker's Blue at `text-sm` with `py-2` (≥24px, ideally 44px on touch). Demote tags to `text-brand-text-secondary` on `bg-brand-surface-elevated` at `0.6875rem`. Add `focus-visible:` styles matching hover — the anchors currently have `hover:text-brand-accent` with no focus counterpart, violating DESIGN.md's own Do.

**Suggested command:** `/impeccable colorize components/project.tsx`

### [P1] Below 640px there are no screenshots whatsoever

**What.** `hidden sm:block` on the `<Image>` (line 103). Verified at 360/390/480/639px: `display: none`, zero images rendered. The Work page on mobile is four grey text blocks.

**Why it matters.** This is the page where "the work is the only proof," and on the device audience 1 is most likely holding, it shows no work. Compounding it, descriptions are 12px — 25% below platform norm — so mobile gets only the smallest text and none of the evidence.

**Fix.** Render the image on mobile as a full-bleed 16:10 `object-cover` band at the top of the card (`aspect-[16/10] w-full rounded-t-lg`) with text beneath; the desktop overhang layout starts at `sm:` unchanged. Raise the description to `text-sm` minimum at all breakpoints.

**Suggested command:** `/impeccable adapt components/project.tsx`

### [P2] No distinction between paid client work and personal projects, and no ordering signal

**What.** Four identical cards, flat and unlabeled — no role, scope, date, or client-vs-personal marker. Separately, `featured: true` is set on Chemung and **NewsLingo**, so the homepage's "Featured Work" pairs the strongest client engagement with a collaborative student-style project and omits Very Important Pickles entirely.

**Why it matters.** PRODUCT.md lists this as explicitly undecided and notes personal projects "serve audience 2 well and audience 1 poorly." Leaving it undesigned doesn't defer the decision — it resolves it in the worst direction. A business owner reads Grimoire and NewsLingo as evidence that DankoDev builds hobby apps.

**Fix.** Add a `Client engagement` / `Personal project` eyebrow above each title in `text-brand-text-muted` (not accent — classification, not action), plus a `Role · Year` line. Group into two labelled sets, client work first. Flip `featured` from NewsLingo to Very Important Pickles.

**Suggested command:** `/impeccable layout app/work`

### [P2] The page opens with "we," ends on a collaboration disclaimer, and has no CTA

**What.** Heading is "Our Work"; the only line of copy says "projects **we've** built." The last card is NewsLingo, whose final sentence — and therefore the page's — is "Built in collaboration with two other developers." Then 192px of void to the footer on desktop, more on mobile. No CTA anywhere.

**Why it matters.** PRODUCT.md line 108 marks the "we" voice a binding correction that "future work must correct, not preserve." It survives in both the heading and the only sentence. Peak-end rule predicts the stored memory of this page is weighted to "collaborative project, then nothing" — the inverse of the intent. And `/work` is the highest-intent surface on the site, terminating with no route to the only conversion path.

Worse: **at 390px the header's Contact link is entirely off-screen** — measured right edge at 481px against a 390px viewport, with `navScrollW === navClientW === 369` and no document scroll. It is unreachable, not merely cramped; `About` is cut too. A mobile visitor at the emotional peak of the site has neither an in-page CTA nor a nav route to `/contact`. Only the footer recovers it.

**Fix.** Heading → `Work`. Intro → something true that does work, e.g. "Every project below was designed, built, and deployed by one person. Two are paid client engagements; two are my own." That single sentence fixes the voice violation, states the differentiator, and resolves the client/personal ambiguity. Add a closing panel after the last card: one plain line plus a primary button to `/contact`. The mobile nav overflow is a separate global fix.

**Suggested command:** `/impeccable clarify app/work`

## Persona Red Flags

**Sam (accessibility / keyboard / screen reader)** — the most damaged persona:
- **Focusing a link scrolls the card's own title out of the card, permanently.** Tab-walk verified: focusing `Grimoire GitHub repository` sets `article.scrollTop = 53`, moving the `<h3>` to −12px relative to the card. VIP does the same at 15px. Nothing resets it — Sam leaves behind a decapitated card. The browser is doing the right thing about an element the layout hid.
- Grimoire's and VIP's links are in the accessibility tree but off-screen — a sighted keyboard user tabs to a focus ring on nothing.
- **No `focus` or `focus-visible` styling on any project link** (`project.tsx:79`, `:90` carry only `hover:` + `transition`). The card is the one component that ignores DESIGN.md's hover=focus parity rule.
- `alt={title}` duplicates the `<h3>` verbatim on all four images: "Chemung Speedrome, heading level three… Chemung Speedrome, image."
- Four `<article>` elements with no accessible name — no `aria-labelledby`.
- Tag pills 9.6px at 3.13:1 (dark) / 4.24:1 (light) — AA failures in both themes.
- 20×20px targets 12px apart — fails WCAG 2.2 AA 2.5.8.
- All links `target="_blank"` with no new-window announcement.
- **No `<h1>` on the page** — the outline starts at `<h2>`.

**Casey (distracted mobile):**
- No screenshots at all — four grey text blocks.
- 12px descriptions held at arm's length, one-handed.
- 20×20 tap targets 12px apart against Apple HIG's 44×44.
- **Contact link off-screen in the header at 390px**; no hamburger, no scroll, no in-page CTA.
- Cards shrink and fade while she's reading — the scroll-linked scale still runs on mobile, so she's reading a card at 0.86 scale / 0.72 opacity on a moving bus.

**Dale, 55, owns a Finger Lakes contracting business, on an iPhone** (derived from PRODUCT.md audience 1):
- He cannot tell that Chemung Speedrome was a paid job — it sits in the same panel as an AI Magic-the-Gathering deck builder. His conclusion: "this person makes apps for fun."
- The one card that would sell him — a local Finger Lakes business exactly like his — has its logo cut in half. On his phone he gets no picture at all.
- Tags say `Astro · TypeScript · Tailwind · Vercel`. None of it tells him the racetrack owner can update the schedule without calling anyone.
- "Our Work" and "we've built" tell him he's hiring a company. When he learns it's one person, he'll feel managed rather than told — the precise inverse of the positioning.
- He reaches the bottom convinced-ish, and there is nothing to do.

## Minor Observations

- `mb-3 sm:mb-8 last:mb-0` is duplicated on both the `motion.div` (line 42) and the `<article>` (line 45). Each `<article>` is an only child, so `last:` always matches and the article's margin classes are dead code.
- **Even-index cards get a 240px text measure; odd-index 272px** — `sm:group-even:pl-8` + `ml-[20rem]` eats 32px more on the even side. This is why "Very Important Pickles" wraps to two lines and contributes to its 15px overflow.
- The 640px breakpoint is a cliff, not a transition: card height jumps 195px → 320px in one pixel, and two of four cards begin clipping at that same pixel.
- `SectionHeading` applies `capitalize`, which will silently mangle any future heading with an intentional lowercase word or acronym.
- Document `<title>` is "Work | DankoDev" but the visible heading is "Our Work."
- `quality={95}` on 960×600 sources rendered at 452px CSS — near-lossless encoding for the page's heaviest payload, ~35% of which is clipped away.
- No `placeholder="blur"` despite static imports making it free; no `sizes` attribute despite a fixed render width.
- **The theme boot script and the theme context disagree.** `app/layout.tsx`'s inline script maps *no stored preference* → dark; `context/theme-context.tsx:47` maps *no stored preference + `prefers-color-scheme: light`* → light, after hydration. On a light-preference system the page boots dark and flips. Global, not `/work`-specific.
- `useScroll` offset `["0 1", "1.33 1"]` means a card reaches full opacity only after traveling 33% of the viewport past entry — on a short laptop viewport more cards sit dimmed simultaneously.

## Questions to Consider

1. **If the screenshot is the proof, why is it the only element on the card that cannot be clicked, focused, or enlarged?** The largest object on the page is the only inert one. What happens if the whole card becomes one link?
2. **What if the card had no fixed height — and the *description* were the constrained thing instead?** One plain sentence for Dale, with the FastAPI/MongoDB depth one click away. Is the missing artifact a `/work/[slug]` route rather than a better card?
3. **What would this page look like if it opened with Chemung Speedrome full-bleed?** This is an Experience surface; the artifact should lead. The first screen is currently a centered "Our Work," a throwaway subtitle, and 310px of empty ground. What is that `<h2>` buying?
4. **What is the honest label for Grimoire and NewsLingo, and what does the page lose by saying it out loud?** Is "Personal project — built to learn FastAPI and Mongo" weaker than the current ambiguity, or stronger, because it's the kind of thing only someone confident says?
5. **Every card ends in two grey icons.** With no testimonials, metrics, or logos permitted, a URL the visitor can open and verify may be the most credible object available. So why is it 20px and grey?
6. **If the scroll-linked opacity ramp were deleted entirely, what would be lost?** DESIGN.md says motion should report state and arrival. What state is a 0.72-opacity card reporting that the scrollbar doesn't already say?
7. **DESIGN.md documents a behavior the code doesn't have** ("clipped by the viewport rather than the card"). Which one is the intent — and how many other DESIGN.md claims describe a design that was never shipped?
