# Pitch Page Studio

## Identity

Pitch Page Studio is a reusable machine for producing **pitch pages**: standalone, animated, single-project detail pages that persuade a recruiter. Think of a pitch page as the visualized version of a GitHub README, aligned with the resume and the repo. It borrows the persuasion structure of a landing page but sells nothing. Its job is to demonstrate your ability through one project. The studio itself is not a website. It is a small in-house agency (a set of AI agents), a fixed build workflow, and a page template, so every project gets a consistent, high-quality page from the same starting point. Status: **active**. The machine works end to end and has produced live pages.

## Stack & Architecture

The studio has two layers: the machine (this folder) and the output (a Next.js page repo produced per project).

**The machine (this folder):**
- **Agents** (`agents/`) are markdown persona files in the Agent Agency format (YAML frontmatter: `name`, `description`, `color`, `emoji`, `vibe`, then a sectioned persona body). Four roles: Pitch Brand Marketer, Pitch UI/UX Designer, Pitch Frontend Developer, Pitch Orchestrator. Each is forked from a proven general-purpose agent persona and retargeted to the pitch-page job. They are the source of truth; to spawn them as Claude Code subagents, install copies into a `.claude/agents/` directory (see Workflow).
- **Workflow** (`workflow/pitch-page-build.md`) is the pipeline that chains the agents: intake, then Brand Marketer and UI/UX Designer in parallel, then Frontend Developer at the merge point, then a recruiter-lens QA gate. Adapted from a landing-page build workflow.
- **Template** (`template/README.md`) specifies the page's fixed section anatomy and the Next.js stack, and holds the slot for the Figma template link that keeps output visually consistent.
- **Inputs** (`inputs/project-intake.md`) is the input contract: what a project must supply before a build (repo, README, resume bullets, pain point, Figma link).

**The output (produced per project, lives in its own repo, not here):**
- **Framework**: Next.js (App Router) + TypeScript, because the code itself is portfolio evidence and Next.js on Vercel is the standard target recruiters recognize.
- **Styling**: Tailwind CSS, for fast, consistent, token-driven layout that maps cleanly from Figma.
- **Animation**: Framer Motion, for scroll reveals and hero motion (the "outstanding" polish), with full control that a code template gives and a regenerating tool does not.
- **Components**: shadcn/ui optional, only where a primitive saves time.
- **Host**: Vercel, for per-branch previews, custom domains, and a free tier.
- **Design source**: the design system is code-defined (`template/DESIGN-SYSTEM.md`). Figma is upstream-only: read via the Figma MCP when evolving the template itself, not per project.

## Workflow

1. **Intake.** Fill `inputs/project-intake.md` for the target project: GitHub repo + README, the 3 to 5 resume bullets to align with, the core pain point, and the Figma template link.
2. **Install the agents (first run only).** Copy `agents/*.md` into a `.claude/agents/` directory that Claude Code discovers from the working directory, adding `tools` and `model` frontmatter so they spawn as subagents. Until then, the Orchestrator can run them by pasting each persona as context.
3. **Run the pipeline.** Follow `workflow/pitch-page-build.md`: Brand Marketer and UI/UX Designer kick off in parallel, Frontend Developer builds at the merge point, Orchestrator runs the recruiter-lens QA gate and loops feedback.
4. **Deploy.** Frontend Developer ships the page repo to Vercel and returns the preview URL.
5. **Log.** Record the build (which project, decisions, output URL) in `MEMORY.md`.

## Rules

- **Every pitch page carries the technical layer.** The one section a normal landing page omits is the point here: a Technical / Stack & Skills section aligned to the resume and the GitHub repo. No page ships without it.
- **The code-defined design system is the visual source of truth.** Do not invent a new look per project. Consistency across pages is the product.
- **Fork, do not reinvent.** New or revised agents fork a proven persona definition and keep the frontmatter schema (`name`, `description`, `color`, `emoji`, `vibe`) plus the section body. Read the source file before editing a persona.
- **The code is part of the portfolio.** Keep the output repo clean, typed, and readable. Recruiters may open it. Ship on Vercel.
- **Persuade honestly.** Distill real value, real features, real metrics from the actual project. No invented claims, no fabricated numbers.
