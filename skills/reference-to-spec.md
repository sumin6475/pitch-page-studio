---
name: reference-to-spec
description: 'Turn a design reference into a build-ready, literal-value spec-prompt that an AI coding agent can reconstruct at high fidelity, INCLUDING its motion (animation + interaction). Takes one or more of: a reference image, a live website (DOM + computed styles + measured motion from browser devtools), or a Figma file (via Figma MCP). Extracts real tokens, layout, copy, asset URLs, AND motion parameters (scroll reveals, stagger, hover/tap, parallax, page transitions) as literal values, then targets a motion engine (framer-motion by default, CSS or GSAP on request). Separates the two layers: BORROW motion + composition from the reference, KEEP the user''s own design system (tokens + copy) when they have one. Use whenever the user has a reference and wants a build prompt or a motion spec — "make a spec from this site", "turn this reference into a build prompt", "clone prompt for this homepage", "pull the spec out of Figma", "extract the motion spec", "keep the animation exactly", "rebuild this site\'s movement in framer-motion", "get the interactions too", "reference to spec", "make a build/motion spec from this design", or references "the spec-prompt workflow". The user provides the reference; this skill extracts and structures real values — it never invents tokens, measurements, motion params, or design decisions.'
---
# reference-to-spec

> **In this factory:** the Pitch UI/UX Designer runs this to produce the per-project MOTION spec (and, when a project supplies its own reference, a full section spec). The template's own motion tokens live in `template/starter/lib/motion.ts` and `template/DESIGN-SYSTEM.md`; this skill governs how motion is *specified* so it comes out as intended rather than as vibes.

## What this skill does
Input: a design reference in one or more forms —
- a **reference image** (screenshot, mockup, moodboard),
- a **live website** (its DOM + computed CSS + measured motion pulled from browser devtools / a
  page-read tool),
- a **Figma file** (via Figma MCP).
Output: one **spec-prompt** — a single build document, in a literal-value style (global styles +
motion tokens -> section order -> per-section detail incl. animation -> reusable components ->
dependencies -> breakpoints -> asset manifest) — that an AI coding agent can build from directly,
plus the prepared assets it depends on.
Rule zero: **this skill extracts and structures real values from the reference. It never invents
design or motion decisions.** Colors, sizes, spacing, and animation params come from the reference
(devtools / Figma give exact values; an image gives approximate values that must be confirmed). If a
value cannot be read and the user cannot supply it, write `[GAP: what is missing]` — never fabricate
a plausible number.

## Two layers: borrow motion + composition, keep your own look
A reference carries two separable things. Decide up front which the user wants:
- **BORROW from the reference:** section composition, layout rhythm, and **all motion** (reveal,
  stagger, hover, scroll-linked, transitions).
- **KEEP the user's own:** design tokens (color/type/spacing) and copy, **when the user already has
  a design system**. In that case extract motion + structure only, and dress it in their tokens.
- If the user has **no** design system, extract the reference's look too (tokens + assets).
State which mode is active in the spec header. Default when a design system exists in the target
repo: **motion + structure from the reference, tokens + copy from the user.**

## The four preparation items (fixed order)
A spec-prompt cannot be written until these exist. Prepared in this order because each depends on
the one before.

| # | Item | Why it must be ready | Where it comes from |
|---|---|---|---|
| 1 | **Assets** — every image as a LIVE hosted URL | An AI agent inserts links, it cannot generate images at build time. A dead or hotlinked URL breaks the build. | Reuse a reference URL only if it is the user's to use; otherwise generate + host, then verify it resolves. |
| 2 | **Tokens** — literal design values + **motion tokens** | High fidelity comes from leaving no value for the AI to guess, motion included. | Extracted from devtools / Figma (exact) or eyeballed from an image (approximate, must confirm). |
| 3 | **Copy** — all text content | Placeholder text makes the AI invent filler. | Read from the reference, or supplied by the user. |
| 4 | **Decisions** — stack, versions, **motion engine + version**, section order, component list | Fixes the build so the AI executes rather than chooses. | User's target stack + the reference's structure. |

## Pipeline: Extract -> Asset -> Tokenize + Copy + Motion -> Confirm -> Write -> QA
Stages run in order. **Never write the spec before the Confirm gate, and never pass Confirm while
any asset is still `NEEDED`.**

### Stage 1 — Extract (silent, adaptive to input)
Read whatever inputs are present and fill every slot possible before asking. Drill depth adapts to
input quality:

| Input source | What to pull | Value quality |
|---|---|---|
| Figma (MCP) | tokens, layout frames, component structure, some copy, asset nodes; prototype transitions if present | exact — `FILLED` |
| Live site (devtools / page read) | computed colors, fonts + weights, sizes, spacing, radius; **motion (see the motion recipe below)**; DOM section order; live image URLs; live copy | exact — `FILLED` |
| Reference image only | approximate palette, apparent layout + section order, apparent type scale; motion can only be **guessed** and must be confirmed or dropped | approximate — `INFERRED` |

Produce, silently:
- **Section order** (top to bottom).
- **Token draft** — literal values grouped: colors, gradients, fonts + weights, type scale (prefer
  `clamp()` when responsive), spacing, radius, shadows.
- **Motion draft** — reusable motion tokens + a per-section motion list (see the motion layer).
- **Component inventory** — every repeated element, each with its exact styles.
- **Copy inventory** — every text string, per section.
- **Asset inventory** — every image, with current URL and role.
Never ask about anything already answered by the input or the conversation.

#### Motion extraction recipe (live site)
Motion is invisible in a static read. Measure it, do not describe it:
1. **Find the primary easing + duration.** Tally `transition-duration` + `transition-timing-function`
   across elements; the most common non-zero pair is the site's primary motion (e.g.
   `0.4s cubic-bezier(0.44,0,0.56,1)`). Record the top 2-3 pairs = the motion vocabulary.
2. **Detect transform animation load.** Count elements with `will-change: transform` and with a
   non-`none` `transform`. High counts mean hover lifts / parallax / reveals are core to the feel.
3. **Detect scroll/load reveals.** Framer exposes `[data-framer-appear-id]`; other stacks use
   IntersectionObserver + a transition, or `@keyframes`. Read keyframe names from the stylesheets.
   Catching an element **mid-animation** (opacity between 0 and 1) confirms a fade+move reveal.
4. **Sample the key moments.** Inspect the hero cluster, one card, and one section header for their
   transition/transform, plus any text with a scroll-linked opacity reveal (word-by-word brighten).
5. For each captured motion, record it as **parameters**: trigger (mount vs scroll-into-view),
   property (opacity / translateY / scale), distance (px), duration, easing, delay/stagger, offset.
If the input is an image only, you cannot measure motion. Either ask the user for one reference
behavior per section, or mark motion `[GAP]` and ship a static spec.

### Stage 2 — Asset plan + generation (Gate 1)
Build the **ASSET MANIFEST**: one row per image — role, current URL (if any), status.
- `REUSE` — the reference URL is the user's / licensed → keep it.
- `NEEDED` — must be generated + hosted before the spec ships (someone else's hotlinked asset, or a
  placeholder).
For every `NEEDED` row: generate (Higgsfield MCP or the tool the user names), host, record the live
URL, **verify it resolves**, then flip to `REUSE`. **Gate 1 — do not proceed while any row is
`NEEDED`.** Missing assets are the top reason a spec fails at build time.

### Stage 3 — Tokenize + Copy + Motion (budgeted questions)
Turn the drafts into clean literal sets, and lock the copy and the motion target.
**Question budget (hard limits):**
- Max 2 rounds, max 5 questions per round, batched into one message.
- Prefer choice format with a **recommended option flagged** (based on what Extract inferred).
- Ask only about: high-risk `INFERRED` values (image-only), target **stack + versions**, **motion
  engine + version** (default: framer-motion; alternatives: CSS transitions/keyframes, GSAP), the
  **two-layer mode** (borrow motion only vs borrow everything), and any placeholder copy.
- Stop when tokens + motion + copy + stack are resolved, or the user says "just
  proceed" — fill the rest with defaults marked `(assumed)`.
If the input was Figma or a live site, most values are `FILLED`; this stage may reduce to one
confirmation about stack, motion engine, and which copy/assets to replace.

### Stage 4 — Confirm (Gate 2)
Present one compact summary: section order, token set (literal), **motion tokens + per-section
motion**, component list, stack + motion engine + versions, layer mode, and the ASSET MANIFEST (all
`REUSE`). Flag every `INFERRED` or defaulted value `(assumed)`. Ask once: proceed or edit. Apply
edits directly.

### Stage 5 — Write the spec
Assemble using the output format below. Every value is literal.

### Stage 6 — QA self-check (before delivering)
Run the "Quality floor" checklist. Fix or `[GAP]` anything that fails. Deliver.

## The motion layer (what to capture and how to write it)
Capture only these motion types; write each as parameters, never adjectives.

| Motion | What to record |
|---|---|
| **Appear / scroll reveal** | trigger (mount vs `whileInView`), property (opacity + translateY), distance px, duration, easing, delay |
| **Stagger** | the per-child delay + which container staggers its children |
| **Hover / tap micro** | `whileHover` (y/scale) + `whileTap` (scale), duration + easing (usually the fast pair) |
| **Scroll-linked** | parallax offset or a word-by-word text opacity reveal; input range -> output range |
| **Section / page transition** | enter/exit property + duration + easing |
| **Loop** | marquee/ticker: speed + direction (use sparingly) |

**Reusable motion tokens** (define once, reference everywhere): a primary `EASE` and a fast
`EASE_FAST` (literal cubic-bezier arrays), reveal `DUR`, hover `DUR_HOVER`, tap `DUR_TAP`, reveal
distance `RISE`, and `STAGGER`. Take the literal values from the extraction, not from habit.

**Translate to the target engine.** Default = **framer-motion**: `initial` / `animate` (mount) or
`whileInView` + `viewport {once:true, margin:"-10% 0px"}` (scroll); `transition {duration, ease,
delay}`; `staggerChildren` on wrappers; `whileHover` / `whileTap`; `useScroll` for scroll-linked;
`useReducedMotion` to gate everything. Note CSS (transitions + `@keyframes` + IntersectionObserver)
and GSAP (ScrollTrigger) as alternatives when the user asks.

**Always add `prefers-reduced-motion`:** when set, render the final state with no transform/opacity
animation.

**Do not over-animate.** Only the motions measured from the reference, mapped to the sections that
warrant them. No parallax on everything, no autoplay loops on body content, no motion on long text
beyond a single signature reveal.

## Spec-prompt output format
One document, in this order.
```
[TITLE] — one line: what it is + target stack + motion engine + fonts + page title.
GLOBAL STYLES
- background, font-family, global reset
- named classes / gradients used across sections (literal values)
MOTION TOKENS
- EASE / EASE_FAST / DUR / DUR_HOVER / DUR_TAP / RISE / STAGGER (literal), + reduced-motion rule
SECTION ORDER
- ordered list of section names, top to bottom
[PER SECTION, in order]
  N. SECTION NAME
  - layout (height, flex/grid, padding — literal or clamp)
  - each element: exact size, color, spacing, type (literal)
  - responsive sizes (Tailwind breakpoints or clamp())
  - MOTION: trigger + property + distance + duration + easing + stagger (literal, by token)
  - which assets it uses (by manifest role)
REUSABLE COMPONENTS
- one block per component: name + exact styles + label/props
KEY DEPENDENCIES
- packages with pinned versions (incl. the motion engine)
RESPONSIVE BREAKPOINTS
- breakpoint system + fluid-type approach
ASSET MANIFEST
- every image: role -> LIVE hosted URL -> (all REUSE, none NEEDED)
```

## Hard rules
- **Literal values, not token references.** Write `#0C0C0C`, `clamp(3rem, 12vw, 160px)`,
  `ease [0.44,0,0.56,1]`, `delay 0.15`. Never `color-primary` or `spacing-md`.
- **Motion as parameters, never adjectives:** duration + easing + offset, not "smooth" or "snappy".
- **Measure motion, don't guess it.** From a live site use the extraction recipe; from an image,
  confirm one behavior per section or mark `[GAP]`. Never fabricate an easing or duration.
- **Respect the layer mode.** If the user keeps their own design system, borrow motion + structure
  only, never the reference's palette or fonts.
- **Always include `prefers-reduced-motion`,** and **do not over-animate**.
- **Every asset URL must be live and the user's** before the spec ships.
- **Extract, don't invent.** Every number traces to the reference or the user. Unknowable +
  unsupplied -> `[GAP: ...]`.
- **Plain language, no metaphors** (technical document).
- **Adapt drill depth to input quality** — image-only earns more questions; Figma / devtools earn
  near-silent extraction.

## Quality floor (Stage 6 checklist)
- [ ] Every section from the reference is present, in order.
- [ ] Every value is literal; no unresolved token names.
- [ ] Motion tokens defined once; each section's motion states trigger + property + distance +
      duration + easing + stagger.
- [ ] `prefers-reduced-motion` handled; motion engine + version pinned; nothing over-animated.
- [ ] Layer mode stated (borrow motion only vs borrow everything) and applied consistently.
- [ ] ASSET MANIFEST: every row `REUSE`, every URL verified live.
- [ ] All copy is final (no lorem / placeholder).
- [ ] Stack + versions pinned.
- [ ] Reusable components defined once, referenced elsewhere.
- [ ] Any gap is marked `[GAP]`, nothing fabricated.

## What this skill never does
- Never invents tokens, measurements, motion params, or design decisions the reference lacks.
- Never writes token references (`spacing-md`) or motion adjectives ("smooth") in place of literal values.
- Never ships a spec with a `NEEDED` asset or an unverified / hotlinked URL.
- Never borrows the reference's palette/fonts when the user is keeping their own design system.
- Never ships motion without a `prefers-reduced-motion` rule.
- Never exceeds the question budget, and never reopens drilling after Confirm without cause.
- Never writes the spec before Gate 1 (assets live) and Gate 2 (Confirm) both pass.
