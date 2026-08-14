/*
  The per-project content model. One pitch page = one PitchContent object.
  The Pitch Brand Marketer fills this from inputs/project-intake.md.
  Keep every claim traceable to the real project. Placeholder text below is marked TODO.

  Copy rules (enforced by the Brand Marketer):
  - Real, specific sentences. No slogans, no buzzwords (empower / unlock / seamless /
    supercharge / elevate / revolutionize / game-changer / "in today's fast-paced world").
  - No em dashes. No lorem, no "John Doe", no invented metrics.
  - Headlines are two-tone: a white line + an indigo line, written as two complementary lines.
*/

export type Heading = {
  top: string; // white line
  accent: string; // indigo line
  body?: string; // supporting copy
};

export type Feature = {
  title: string;
  body: string;
  points?: string[]; // optional supporting detail; vary length across features
  image?: string; // path under public/ to a real screenshot; falls back to the label
  visualLabel?: string; // caption shown when there is no image yet
};
export type Decision = { title: string; body: string };
export type Metric = { label: string; value: string };

export type PitchContent = {
  projectName: string;
  hero: {
    eyebrow: string; // small indigo label above the headline
    headline: string; // the value + pain point, one line
    subhead: string;
    primaryCta: string;
    secondaryCta: string;
    image?: string; // when set, the hero shows this screenshot on a scroll-tilt device frame
    imageAlt?: string; // otherwise the hero shows the abstract shape cluster
  };
  problem: Heading & { points: string[]; image?: string; visualLabel?: string };
  features: Heading & { items: Feature[] };
  technical: Heading & {
    stack: string[];
    decisions: Decision[];
    skills: string[];
    learnings: string[];
  };
  outcomes: Heading & { metrics: Metric[]; notes: string[] };
  cta: Heading;
  links: {
    demo?: string;
    repo?: string;
    resume?: string;
  };
};

// TODO: replace this placeholder with real content for the target project.
export const content: PitchContent = {
  projectName: "Project Name",
  hero: {
    eyebrow: "What this project is",
    headline: "The one-line value this project delivers",
    subhead:
      "A short subhead a recruiter reads in a second. What it is, who it helps, and why it matters.",
    primaryCta: "View the repo",
    secondaryCta: "Live demo",
  },
  problem: {
    top: "The problem.",
    accent: "Why it mattered.",
    body: "Two or three lines on who hurts, why it matters, and what was genuinely hard about solving it.",
    points: [
      "Who hurts, in one line.",
      "Why it matters, in one line.",
      "What made it hard to solve.",
    ],
  },
  features: {
    top: "What it does.",
    accent: "The parts worth showing.",
    body: "Three to five standouts, not every feature. Lead with what a recruiter would find notable.",
    items: [
      {
        title: "The standout capability",
        body: "Two lines on what it does and why it stands out. Pair it with a real screenshot of this exact screen.",
        points: ["A concrete detail worth pointing at.", "A second, if it earns its place."],
        visualLabel: "Screenshot of this feature",
      },
      {
        title: "The second thing worth showing",
        body: "Some features need only a sentence and an image. Do not pad every one to the same length.",
        visualLabel: "Screenshot of this feature",
      },
      {
        title: "The third",
        body: "Keep the strongest feature first and the rest in descending order of what a recruiter cares about.",
        points: ["The one detail that makes this notable."],
        visualLabel: "Screenshot of this feature",
      },
    ],
  },
  technical: {
    top: "How it's built.",
    accent: "The decisions behind it.",
    body: "The stack, the engineering choices, and the skills this project demonstrates, aligned to the résumé.",
    stack: ["TypeScript", "Next.js", "PostgreSQL", "Add the real stack"],
    decisions: [
      { title: "A key engineering decision", body: "The tradeoff behind it, in one or two lines." },
      { title: "Another decision", body: "The tradeoff behind it, in one or two lines." },
    ],
    skills: [
      "A skill mapped to a résumé bullet",
      "A second demonstrated skill",
      "A third demonstrated skill",
    ],
    learnings: ["An honest takeaway from building it.", "A second learning."],
  },
  outcomes: {
    top: "What came of it.",
    accent: "And what I learned.",
    body: "Real numbers only. If there are none, lead with the learning instead.",
    metrics: [
      { label: "Real metric", value: "00" },
      { label: "Real metric", value: "00" },
    ],
    notes: ["If there are no real numbers, lead with the learning here instead."],
  },
  cta: {
    top: "Want the full story?",
    accent: "Read the code.",
    body: "The repo, the live demo, and the résumé are one click away.",
  },
  links: {
    demo: "https://example.com",
    repo: "https://github.com/your/repo",
    resume: "https://example.com/resume.pdf",
  },
};
