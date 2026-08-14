# Lessons

Things that went wrong while building real pages with this studio, and what fixed them. Each one is already applied to the template, so you should not hit them again. They are written down because the reasoning is easy to lose.

## Figma tokens alone are not the design

The first build of the starter pulled only `get_variable_defs` (colors and type) and invented the layout. The result was light-themed, left-aligned, and looked nothing like the template it was supposedly built from.

Tokens answer *"what colors"*. They do not answer *"what does it look like"*.

**The fix:** also call `get_design_context` on the section sublayers. A full artboard is too large to fetch at once, so go section by section. That returns real reference code plus a screenshot, and the screenshot is what reveals theme, alignment, and design language. Look at it before writing a line of layout code.

## Reduced motion blanked the whole page

`reveal()` and `riseIn()` returned `{ initial: false }` when reduced motion was on. But `useReducedMotion()` is `null` on the server and on the first client render, so Framer had already written `opacity: 0` onto the node and nothing ever animated it back.

Anyone with `prefers-reduced-motion` set saw empty sections. A real accessibility bug that no normal test catches, because the page looks perfect with motion enabled.

**The fix:** return an explicit final state (`SHOWN`) instead of `false`. Both `lib/motion.ts` files carry the fix.

## Screenshotting your own pitch page comes back blank

Headless Chrome captures of a pitch page render empty, because the scroll reveals never fire under `--virtual-time-budget`.

**The fix:** pass `--force-prefers-reduced-motion`. With that flag, plus the fix above, the full page renders.

## How to get a good screenshot when the app won't cooperate

Most real apps are behind auth with no seed data, so a fresh local run renders an empty shell. Raw screenshots also tend to be the wrong shape: a centered-column screen leaves huge empty margins in a 16:9 frame.

**What works:** build a self-contained static HTML that mirrors the real screen, styled by concatenating **the app's own stylesheets**, then capture it with headless Chrome at 2x:

```bash
chrome --headless --force-device-scale-factor=2 --window-size=1600,900 \
  --virtual-time-budget=4500 --force-prefers-reduced-motion \
  --screenshot=out.png file:///path/to/mockup.html
```

Fidelity is high because the CSS is the shipped CSS. Stack several screens in one file and split the capture with PIL to batch them.

Two traps: a repo can contain more than one stylesheet with the same name (an old placeholder page and the real one) and pointing at the wrong one silently renders unstyled. And pick a screen that is visually *full* at a wide ratio before you wire it in. Check the actual image, not the filename.

## Deploy gotchas on Vercel

- **Creating the project with `vercel project add` sets the Framework Preset to "Other".** The deploy then serves only static `public/` files, so the root 404s while `/shots/*.png` still returns 200. The template ships a `vercel.json` pinning `{"framework":"nextjs"}` to prevent this. Importing via GitHub auto-detects Next.js, so this only bites the CLI-first path.
- **`vercel link` 400s on a project name with uppercase letters.** Pass `--project <lowercase-name>` explicitly when the folder name has capitals.
- **`vercel link` writes `.env.local`** (an OIDC token) and appends `.env*` to `.gitignore`. Commit the gitignore change, never the file.
- **Deployment Protection can put a login wall in front of the page.** Check the plain `<project>.vercel.app` first: on a git-imported project that URL is public and only the team alias is protected. Do not disable protection before confirming you actually need to.
- **Never run `npm run build` while `npm run dev` is up on the same folder.** It corrupts `.next` and the dev server starts 500ing with `__webpack_modules__[moduleId] is not a function`. Kill dev, `rm -rf .next`, restart.

## The design system is code-defined, not fetched per build

Figma is upstream-only: you read it when you want to *change* the template, not on every page build. Per-project work touches `lib/content.ts` and screenshots, never design.

The reason is consistency. If every build re-derives the look from a design tool, every page drifts a little, and the whole point of a template is that they don't.

## Brand tokens have to cover more than color

A theme swap that only changes colors reads as a tint, not as a different design system. What makes a swap feel native is that it also carries **font family (body and heading), heading weight and tracking, button and card radius, and shadow style**.

That is why `theme/*.css` defines all of those, and why the default (ExtraBold sans, 8px buttons) and the editorial-serif alternative (400 serif, pill buttons) look like genuinely different products rather than the same page recolored.
