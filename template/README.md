# Pitch Page Template

This is the spec for the page the studio produces. It defines the fixed section anatomy, the stack, and the Figma link that keeps every pitch page visually consistent. The actual Next.js repo is scaffolded per build (not yet created). This file is what the UI/UX Designer and Frontend Developer build against.

## Figma template link

> **Paste the Figma template URL here.** This is the visual source of truth. The UI/UX Designer reads tokens and measurements from it via the Figma MCP, and the Frontend Developer pulls exact values from it. Do not invent a new look per project.

- Figma file: `<paste your Figma file URL>`
- Node or frame for the pitch-page template: `<paste the frame URL, e.g. ...?node-id=60-34>`

The design system is already encoded in code (see `DESIGN-SYSTEM.md`), so Figma is optional. Leave these blank and the starter's default theme applies.

## Stack

- **Framework**: Next.js (App Router) + TypeScript
- **Styling**: Tailwind CSS, tokens mirrored from the Figma template
- **Animation**: Framer Motion, scroll reveals and hero motion, reduced-motion fallbacks required
- **Components**: shadcn/ui optional, only where a primitive saves time
- **Host**: Vercel, per-branch previews, custom domain
- **Design source**: Figma, read via MCP

Lighter alternative if interactivity ever matters less than raw performance: Astro + Tailwind. Not the default.

## Fixed section anatomy

Order is fixed. Every page uses this spine so pages stay consistent. A section can be lean, but none is dropped except where marked optional. Full definitions live in `../PRD.md`.

| # | Section | Purpose | Notes |
| --- | --- | --- | --- |
| 1 | **Hero** | Project name/brand + the pain point, in one instant line | Strongest motion here |
| 2 | **Problem** | Who hurts and why it matters | 2 to 3 beats |
| 3 | **Features** | 3 to 5 standout capabilities, shown visually | Not a bullet dump; animate on scroll |
| 4 | **Technical / Stack & Skills** | Stack, key decisions, skills, learnings, aligned to resume + repo | The differentiator. Scannable highlight, mandatory. |
| 5 | **Outcomes / Key learnings** | Real results or metrics, honest takeaways | Numbers only if real |
| 6 | **Call to action** | Prominent links to demo, repo, resume | The handoff |
| 7 | **Optional hero asset** | Generated image, 3D, or short clip | Only where it raises the ceiling |

## Confirmed design system (from Figma frame 60-34 / node 107:935)

Frame `60-34` is the "Portfolio / Pitch Doc" template: a full landing-page layout with a desktop (1440px) and a mobile (393px) variant. Placeholder brand is "trakor". Read via the Figma MCP (`get_variable_defs` + `get_design_context` on node `107:935` and its section sublayers).

**The template is DARK themed.** This is the single most important fact about it: navy base, white headings, indigo accents. Tokens:

- **Base** Blue Gray/900 `#0F172A` — the page background
- **Primary** Indigo: 400 `#818CF8` (accent headline line + eyebrow), 500 `#6366F1` (button border), 600 `#4F46E5` (button fill, shape outlines), 900 `#312E81` (filled shape)
- **Body copy** Blue Gray/300 `#CBD5E1` on dark
- **Secondary surface** Blue Gray/700 `#334155` fill + /600 `#475569` border
- **Type** Roboto: display 72/800, h2 56/800, h3 48/800, h5 32/700, h6 24/700, body 18/400, button 20/500 (0.5px tracking)
- **Elevation** two shadow levels (`shadow-card`, `shadow-elevated`)

**Design language (the part tokens alone don't tell you):**

- **Two-tone headings**: first line white, second line Indigo/400. Write section titles as two complementary lines.
- **Hero is centered**: eyebrow → 72px headline → body → two buttons → shape cluster below.
- **Shapes** are overlapping *outline* squares (Indigo/600, ~4px border) rotated 0/45/60/75°, with a filled Indigo/900 square rotated 15° inside. Not filled rounded rectangles.
- **Check lists**: 24px check icon + 18px white text.
- **Buttons**: `rounded-[8px]`, primary = Indigo/600 fill + Indigo/500 border; secondary = Blue Gray/700 fill + /600 border.
- **Images**: `rounded-[20px]` + XL shadow.
- **Section padding** 80px, gaps 80px, max width 1440.

These are wired into the starter at `starter/app/globals.css` (`@theme`) and `starter/components/ui.tsx` (Button, SectionHeading, CheckItem).

## Section to component map (as built)

| Section | Starter component | Figma source | Responsive behavior |
| --- | --- | --- | --- |
| Hero | `sections/Hero.tsx` — centered eyebrow + 72px headline + 2 buttons + rotated outline shape cluster | `107:947` | centered throughout, headline 48px on mobile |
| Problem | `sections/Problem.tsx` — two-tone heading + check list, visual slot beside | `107:996` pattern | 2-col desktop, stacked mobile |
| Features | `sections/Features.tsx` — centered heading + cards | `107:965` pattern | 3-up / 2-up / 1-up |
| Technical | `sections/Technical.tsx` — heading + stack badges + decision cards + skills check list | `107:996` / `107:1009` | 2-col desktop, stacked mobile |
| Outcomes | `sections/Outcomes.tsx` — metric tiles + notes | `107:1009` | 4-up tiles, stacked mobile |
| CTA | `sections/CTA.tsx` — centered panel + link row | `107:1030` | centered, wraps on mobile |

**Open visual slots.** Figma's layout leans on real product imagery (`Picture`, `Screen/Desktop`, a graph, a testimonial slider). The starter leaves a labelled placeholder in Problem; swap in real screenshots per project via `next/image`. The slider and logo bar are intentionally not built, they are SaaS-marketing furniture a pitch page doesn't need.

## Non-negotiables

- Pull tokens from the Figma template. Do not hand-pick one-off values.
- The Technical section ships on every page and reads as a highlight, not a paragraph.
- Every animated element has a reduced-motion fallback.
- WCAG AA, Lighthouse 90+ Performance and Accessibility, correct SEO and Open Graph.
- The repo stays clean and typed. A recruiter may open it.

## Status: scaffolded

The starter is built at [`starter/`](starter/). Done:

1. Next.js 15 + TypeScript repo with Tailwind v4 and Framer Motion configured.
2. Figma token system mirrored into Tailwind `@theme` tokens.
3. The six fixed sections built as components matching this anatomy.
4. Reduced-motion fallbacks, SEO + Open Graph metadata.

Remaining:

- Run a build per project on real content in `starter/lib/content.ts`.
- Set up the Vercel project and a preview deploy.
- Pull any exact per-node measurements from Figma via MCP during a build if pixel fidelity needs it.
