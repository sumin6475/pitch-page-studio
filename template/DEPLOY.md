# Deploying a Pitch Page

Each pitch page is a **standalone static Next.js site**: no backend, no database, no environment variables. That makes deployment trivial, much simpler than deploying a real app. The build is fully prerendered (`○ Static`), so it runs on Vercel's free tier, fast.

The Pitch Frontend Developer runs this as the last step of a build. A human can follow the same steps by hand.

## One-time setup

- A **Vercel account** (free).
- **Auth**, one of: `vercel login` (CLI, interactive, once) · the Vercel MCP authorized · a `VERCEL_TOKEN` env var for non-interactive/CI.
- **Recommended path also needs GitHub** (the page's code is portfolio evidence, so it should live in a repo a recruiter can open).

## Per page: from template to live URL

### 1. Make the per-project repo

The studio's `template/starter/` is the shared template. A build **copies it out** into its own repo (you do not deploy the whole Pitch Page Studio folder).

```bash
# copy the template WITHOUT build artifacts, into a sibling folder
rsync -a --exclude node_modules --exclude .next \
  "pitch-page-studio/template/starter/" "../<project>-pitch/"
cd "../<project>-pitch"
npm install
```

Then fill it in:
- `lib/content.ts` — the real content (Brand Marketer's output).
- `app/theme.css` — the active theme (default indigo/dark, or the project's own — copy from `theme/<project>.css`).
- `public/` — real screenshots; wire them into the section visual slots via `next/image`.

Verify before deploying:

```bash
npm run build   # must pass, types + static gen
```

### 2. Deploy

**Recommended — GitHub + Vercel (CI/CD + code on GitHub):**

```bash
git init && git add -A && git commit -m "Pitch page: <project>"
# create a GitHub repo, then:
git remote add origin git@github.com:<you>/<project>-pitch.git
git push -u origin main
```

Then in Vercel: **New Project → import the repo → Deploy**. Zero config (Vercel auto-detects Next.js). After this, every push redeploys production and every PR gets a preview URL.

**Fast — Vercel CLI (one live URL, no GitHub):**

```bash
# from the repo root
npx vercel            # preview deploy
npx vercel --prod     # production deploy
```

Or use the built-in skill, which wraps the CLI flow: `/vercel:deploy` (preview) or `/vercel:deploy prod` (production). First run links the project interactively.

### 3. Verify the deploy

Do not trust the status code alone. Open the production URL, and:

```bash
curl -s -o /dev/null -w "%{http_code}\n" https://<project>-pitch.vercel.app   # expect 200
```

Confirm the page renders real content (not a 404 shell), the CTA links (demo/repo/résumé) work, and the Open Graph preview looks right (paste the link into a chat to check).

### 4. Custom domain (optional)

Vercel → Project → **Domains**. e.g. `<project>.yourdomain.com`, or a path on your main domain.

## How it connects to the portfolio

Each pitch page is its **own deploy with its own URL**. The portfolio (About Me + project grid) is separate; each project card links out to that project's pitch-page URL. The pages are leaves, the portfolio is the hub.

**Repo strategy:** one repo per page (recommended — each repo is a showcase a recruiter opens) or a single `pitch-pages` monorepo with a folder per project (less repo sprawl; set the Vercel project's Root Directory per page).

## Notes specific to this template

- **No env vars, no secrets** — nothing to configure in Vercel.
- Deploy the **repo root directly** (no `web/` nesting like some projects have).
- `.gitignore` already excludes `.next`, `node_modules`, `.vercel`.
- **`vercel.json` pins `"framework": "nextjs"`** — keep it. Gotcha learned the hard way: if you create the Vercel project with `vercel project add <name>` (a blank project), its Framework Preset defaults to **"Other"**, and the deploy then serves only the static `public/` files, so the root 404s while `/shots/*.png` still 200. The `vercel.json` framework setting overrides that. (Importing via GitHub instead auto-detects Next.js, so this only bites the CLI-first path.)
- **Deployment Protection**: new projects may have Vercel Authentication ON, which puts a login wall in front of the page (visitors get `<title>Login – Vercel</title>`). For a public portfolio page, turn it off: Project → Settings → Deployment Protection → Vercel Authentication → Disabled.
- URL shape depends on how the project was created. A **git-imported** project's public URL is `<project>.vercel.app`; its `<project>-<team-slug>.vercel.app` alias sits behind Deployment Protection and redirects to a login. A **CLI-created** project is the other way round. Check the plain `<project>.vercel.app` first before assuming a login wall.
- Bump the `year` constant in `components/Footer.tsx` if the calendar year has changed (kept static to avoid hydration drift).
