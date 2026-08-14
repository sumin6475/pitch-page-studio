# Pitch Page Design System

The single source of truth for how a pitch page looks and moves. This answers the question "do we use a defined token system, or grab from Figma every time?"

**Answer: a defined token system, in two layers.** Figma is the *upstream origin*, consulted only when the template design itself changes, not on every build. Per project you fill content, not design.

| Layer | Where it lives | Role |
| --- | --- | --- |
| **Semantic roles** (page, surface, heading, accent, …) | `starter/app/globals.css` `@theme` → utilities like `bg-page`, `text-heading`, `bg-accent-solid`, `rounded-btn`, `font-heading` | What components reference. Components never hardcode a hex, weight, or radius. |
| **Active brand** (the literal values) | `starter/app/theme.css` (`--brand-*` vars) | **The one file you swap to change the whole design system.** |
| **Theme library** | `starter/theme/*.css` (`default.css` = the indigo/dark default; `editorial-serif.css` = a warm-paper serif alternative) | Named brands ready to copy into `app/theme.css`. |
| **Motion tokens** (easing, duration, distance, stagger) | `starter/lib/motion.ts` | One `reveal()` / `riseIn()` helper. Components never scatter durations. |
| **Component specs** (button, heading, check item) | `starter/components/ui.tsx` | Encodes the component styles once, in semantic roles. |
| **Upstream origin** | Your Figma file, if you have one | Where the default brand came from. Re-read only to evolve the template, never per project. |

A per-project build touches `lib/content.ts` (content) and drops in screenshots. **If the project has its own design system** (a `tokens.json`, a `DESIGN.md`, or just its `globals.css`), the UI/UX Designer maps it onto the semantic roles as a theme file and activates it; layout, components, and motion stay identical. Structure is the studio's, skin is the project's. See `starter/theme/README.md` for the swap procedure and the role table.

Brand tokens cover more than color: **font family (body + heading), heading weight and tracking, button/card radius, and shadows** are all brand-level, because they carry the brand voice (the default is ExtraBold sans + 8px buttons; the editorial-serif theme is a 400 serif + pill buttons).

Everything below documents the **default brand** (the Figma indigo/dark template).

## Color (dark theme)

Base is navy; headings white; one accent (indigo). No second accent, no gradients.

| Token | Hex | Use |
| --- | --- | --- |
| `ink-900` | `#0F172A` | page background |
| `ink-800` | `#1E293B` | card surfaces (at 60% for depth), borders |
| `ink-700` / `ink-600` | `#334155` / `#475569` | secondary button fill / border |
| `ink-300` | `#CBD5E1` | body copy on dark |
| `ink-400` | `#94A3B8` | muted captions |
| white | `#FFFFFF` | headings, primary text |
| `primary-400` | `#818CF8` | the indigo accent line, eyebrow, metric numbers, check icons |
| `primary-600` / `primary-500` | `#4F46E5` / `#6366F1` | primary button fill / border, shape outlines |
| `primary-900` | `#312E81` | filled shape in the hero cluster |

The single accent is indigo. It is the one place color does work. If a project needs to differentiate, change the accent ramp here, in one place, not per component.

## Type

Roboto throughout. Headings are ExtraBold (800) and high-contrast, never thin.

| Token | Size / weight | Use |
| --- | --- | --- |
| `text-display` | 72 / 800 | hero headline |
| `text-h2` | 56 / 800 | metric numbers |
| `text-h3` | 48 / 800 | section headings (desktop) |
| `text-h5` | 32 / 700 | section headings (mobile), sub-headings |
| `text-h6` | 24 / 700 | card titles |
| `text-subtitle` | 20 / 500 | eyebrow label |
| `text-body-lg` | 18 / 400 | body copy |
| `text-btn` | 20 / 500, 0.5px tracking | buttons |

## Spacing, radius, elevation

- **Section rhythm**: `py-20` (80px) vertical, `px-6 md:px-20` horizontal, max width 1440. Vary the *internal* rhythm; do not make every block evenly spaced.
- **Radius**: `rounded-lg` (8px) on buttons and badges; `rounded-[20px]` on cards, panels, and image slots. Two radii, used consistently, not one uniform value on everything.
- **Elevation**: `shadow-card`, `shadow-elevated`. On the dark base these read as subtle depth; lean on borders (`border-ink-800`) as the primary separator.

## Motion tokens (`lib/motion.ts`)

Defined once, referenced everywhere. Restrained on purpose: one signature reveal per section, no parallax, no loops. The Figma is static, so these are deliberate authored values.

| Token | Value | Meaning |
| --- | --- | --- |
| `EASE` | `[0.16, 1, 0.3, 1]` | primary reveal easing |
| `EASE_FAST` | `[0.4, 0, 0.2, 1]` | hover / tap |
| `DUR` | `0.55s` | reveal duration |
| `DUR_HOVER` | `0.18s` | hover duration |
| `RISE` | `20px` | reveal translateY |
| `STAGGER` | `0.08s` | per-child delay |
| `VIEWPORT` | `{ once: true, margin: "-10% 0px" }` | scroll trigger |

`reveal(reduce, delay)` and `riseIn(reduce, delay)` both gate on `prefers-reduced-motion`: when set, the final state renders with no animation. Every animated element must route through these.

## Component specs (`components/ui.tsx`)

- **Button**: `rounded-lg`, `text-btn`, 0.5px tracking. `primary` = `primary-600` fill + `primary-500` border. `secondary` = `ink-700` fill + `ink-600` border. `ghost` = text only.
- **SectionHeading**: two-tone. White `top` line + `primary-400` `accent` line, optional body. `align` left or center.
- **CheckItem**: 24px indigo check icon + 18px white text. Use for real lists, not decoration.

## The rule

Change design here and in `globals.css` / `ui.tsx` / `motion.ts`. Never inline a one-off hex, duration, or radius in a section component. If a value is missing, add a token, do not hardcode.
