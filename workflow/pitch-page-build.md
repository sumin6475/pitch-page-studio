# Pitch Page Build Workflow

Ship one project's pitch page using four agents. Adapted from a landing-page build workflow, retargeted from a selling landing page to a recruiter-facing pitch page. The Pitch Orchestrator runs this. The other three agents do the work.

## The scenario

You have one project (a GitHub repo with a README) and you want a standalone, animated page that shows a recruiter what it is, why it matters, and that you can build. The page is the visualized version of the README, aligned with the resume.

## The team

| Agent | Role in this workflow |
| :---- | :---- |
| Pitch Orchestrator | Runs the pipeline, holds the recruiter-lens gate |
| Pitch Brand Marketer | Distills the value and writes the copy |
| Pitch UI/UX Designer | Maps copy to the Figma template, plans motion |
| Pitch Frontend Developer | Builds the Next.js page and deploys to Vercel |

## Prerequisites

- `inputs/project-intake.md` filled for this project
- Figma, Vercel, and GitHub MCPs authorized
- Agents installed as spawnable subagents, or their personas pasted as context

## The workflow

### Phase 1: Intake (Orchestrator)

Read `inputs/project-intake.md`. Confirm all fields are present: repo URL, README, resume bullets, pain point, Figma template link. If a field is missing, ask the user before proceeding.

### Phase 2: Copy + Design (parallel kickoff)

**Step 2a: Activate Pitch Brand Marketer**

```
Activate Pitch Brand Marketer.

Read inputs/project-intake.md and the GitHub repo + README for [Project Name].

Produce the messaging doc:
1. One-liner: the project + the pain point it solves, graspable in 5 seconds
2. Positioning: pain point, value, differentiator, resume alignment
3. Section copy for all six sections: Hero, Problem, Features (3 to 5),
   Technical / Stack & Skills, Outcomes, CTA
4. The resume-aligned technical narrative (the differentiator)

Honest only. Every claim traces to the repo, README, or intake. Voice: direct, no em dashes.
```

**Step 2b: Activate Pitch UI/UX Designer (in parallel)**

```
Activate Pitch UI/UX Designer.

Read the Figma template via the Figma MCP and inputs/project-intake.md.

The design system is already defined in template/DESIGN-SYSTEM.md and the starter tokens.
Design against it; do not re-derive the look. Once the Brand Marketer's messaging doc is
ready, map the copy onto the fixed section anatomy and produce the design spec:
0. THEME: check the intake's "own design system" field. If the project ships one, map it
   onto the semantic roles as template/starter/theme/<project>.css and activate it in
   app/theme.css (skin swaps, structure and motion stay). Otherwise use the default theme.
1. Confirm tokens against template/DESIGN-SYSTEM.md (do not invent new colors or type)
2. Section-by-section layout with emphasis and responsive behavior
3. The Technical section shown as a scannable highlight, not a paragraph
4. A motion spec via the reference-to-spec skill: each element as literal params
   (trigger, property, distance, duration, easing, stagger), using the motion tokens in
   lib/motion.ts, plus the reduced-motion fallback
5. Accessibility notes (contrast, keyboard, semantics)
6. Run the AI-smell checklist from the UI/UX Designer persona; replace any tell with a
   deliberate choice
```

Token extraction runs immediately. Section mapping follows the messaging doc. This keeps the Designer busy while the Marketer writes.

### Phase 3: Build (merge point)

The Frontend Developer needs both the messaging doc and the design spec. Do not start on one.

**Step 3: Activate Pitch Frontend Developer**

```
Activate Pitch Frontend Developer.

Build the pitch page from:
- Messaging doc: [paste Brand Marketer output]
- Design spec: [paste UI/UX Designer output]

Stack: Next.js (App Router) + TypeScript + Tailwind + Framer Motion, shadcn/ui optional.
Requirements:
- Pull exact tokens from the Figma template via MCP
- Implement the animation plan, each element with a reduced-motion fallback
- WCAG AA, mobile-first, Lighthouse 90+ Performance and Accessibility
- SEO and Open Graph tags
- Wire real CTA links: live demo, GitHub repo, resume
- Clean, typed repo (a recruiter may open it)

Deploy to Vercel following template/DEPLOY.md (copy the template into a per-project repo,
fill content + theme + screenshots, npm run build, then push to GitHub + import in Vercel,
or /vercel:deploy prod). The page is static with no env vars. Return the repo URL and the
live URL, and confirm the URL responds 200 with real content.
```

### Phase 4: Recruiter-lens QA (Orchestrator gate)

**Step 4: Run the gate**

```
Run the recruiter-lens checklist from the Pitch Orchestrator persona against the deployed page and PRD.md:
1. 5-second value  2. Technical ability visible  3. Resume alignment  4. Links correct
5. Motion serves comprehension  6. Fast and accessible  7. Shareable  8. Consistent  9. Honest
10. Does not look AI-generated (no buzzword copy, no gradient/purple drift, no identical-card
    grid, no placeholder residue). If it does, route the specific tell to its owner.

IF all pass: report the URL to the user and log the build.
IF any fail: loop specific feedback to the owning agent (copy to Brand Marketer,
layout/motion to UI/UX Designer, implementation to Frontend Developer). Max 3 loops
per issue, then escalate to the user.
```

## Timeline (rough)

| Step | Activity | Agent |
| --- | --- | --- |
| 1 | Intake check | Orchestrator |
| 2 | Copy + token extraction kick off (parallel) | Brand Marketer + UI/UX Designer |
| 3 | Section mapping and design spec | UI/UX Designer |
| 4 | Build starts (merge point) | Frontend Developer |
| 5 | First version deployed to Vercel preview | Frontend Developer |
| 6 | Recruiter-lens QA | Orchestrator |
| 7 | Apply feedback | owning agent |
| 8 | Ship | Frontend Developer + Orchestrator |

## Key patterns

1. **Parallel kickoff**: copy and token extraction are independent, so they start together.
2. **Merge point**: the Frontend Developer needs both the messaging doc and the design spec.
3. **Feedback loop**: the QA gate routes each issue to its owner, not a general note.
4. **One gate, held firm**: the recruiter lens is the only gate, and nothing ships past it.
