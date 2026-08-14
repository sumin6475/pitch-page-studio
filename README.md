# Pitch Page Studio

Turn one of your projects into a page that makes a recruiter want to keep reading.

A **pitch page** is a single project's story, told the way a landing page tells a product's story: a hero, the problem, what it does, and how it's built. It sells nothing. It just shows that you built something real.

This repo is the machine that makes them, not a page itself. Point it at a project and it gives you a Next.js site you can deploy in one command.

## Why not just write a README

A README asks people to read. A pitch page shows them. Same content, but with real screenshots of the app, motion as they scroll, and one section a normal landing page never has: **how it's built** — the stack, the engineering decisions, and what you learned. That section is the whole point.

## What you get

Every page comes out with the same six sections in the same order, so all your projects look like they belong together:

**Hero → Problem → Features → How it's built → Outcomes → Links**

The look is defined in code, not fetched from a design tool each time. That is what keeps pages consistent instead of slowly drifting apart.

## Getting started

**1. Fill in the intake.** Copy `inputs/project-intake.md` and answer the questions about your project: the repo, the problem it solves, the features worth showing, your stack, and which screenshots exist.

**2. Copy the starter into its own folder.**

```bash
rsync -a --exclude node_modules --exclude .next template/starter/ ../my-project-pitch/
```

**3. Fill in two things.** `lib/content.ts` gets your real content. `public/` gets your screenshots. You do not touch the design.

**4. Deploy.**

```bash
npm install && npm run build && npx vercel --prod
```

Full deploy notes, including the Vercel gotchas worth knowing about, are in `template/DEPLOY.md`.

## Making it look like your project

The whole design lives in one file: `app/theme.css`. Swap it and the entire page changes — colors, fonts, heading weights, corner radius, shadows. The components never change.

Two themes ship with it. `default.css` is dark navy with indigo accents. `editorial-serif.css` is warm paper with serif headlines and pill buttons. They look like completely different products, which is the point.

If your project already has its own design system, map it onto the same slots and the page will wear your project's skin. `template/starter/theme/README.md` walks through it.

## Running it with AI agents

The build can be run by four agents, each with its own job:

| Agent | What it does |
|---|---|
| **Brand Marketer** | Reads your repo and writes the copy |
| **UI/UX Designer** | Picks the theme and plans the motion |
| **Frontend Developer** | Builds the page and deploys it |
| **Orchestrator** | Runs the pipeline and checks the result like a recruiter would |

The personas live in `agents/`. Copy them into a `.claude/agents/` folder to spawn them as subagents. `workflow/pitch-page-build.md` is the pipeline they follow.

You can also just do it yourself. The agents are a convenience, not a requirement.

## What's in here

```
agents/       The four agent personas
workflow/     The build pipeline
skills/       reference-to-spec: turn a design you like into a build spec
template/
  README.md         Section-by-section spec
  DESIGN-SYSTEM.md  How the theme system works
  DEPLOY.md         Template → repo → live URL
  starter/          The actual Next.js starter
inputs/       The intake form
docs/
  LESSONS.md  Things that broke while building real pages, and the fixes
PRD.md        What a pitch page is, and the bar it has to clear
```

## Two decisions worth knowing

**Code, not a page builder.** A tool like Lovable regenerates differently every time and keeps the code in its own sandbox. A code template produces the same result every time, and the code itself is something a recruiter can open.

**Every page shows how it's built.** It would be easy to drop that section and end up with a nice-looking landing page. Don't. It is the only part that proves you can do the work.

## License

MIT. See [LICENSE](LICENSE).
