export const site = {
  name: "Floris Tisseyre",
  url: "https://tisseyre.dev",
  role: "Product engineer",
  description:
    "Product engineer, 20 years. A results-driven engineering approach, multiplied by systems of AI agents and the proofs that keep them honest.",
  email: "f.tisseyre@gmail.com",
  github: "https://github.com/FlorisTisseyre",
  // No LinkedIn URL in the CV sources yet: set it here and it shows up everywhere.
  linkedin: null as string | null,
  cvPdf: "/floris-tisseyre-cv.pdf",
  location: "Gap, French Alps",
};

export type Demo = {
  slug: "jarvis" | "tanpi" | "atelier";
  name: string;
  href: string;
  poster: string;
  kicker: string;
  title: string;
  pitch: string;
  facts: { figure: string; text: string; proof: string }[];
  /** What the demo bar says the visitor is looking at, long and short (phone). */
  bar: { long: string; short: string };
  /** A short film of the demo, loaded only when the visitor asks for it. */
  film?: { src: string; poster: string; length: string };
};

// Posters are produced by the demo builds at these fixed paths (1600×1000).
export const demos: Demo[] = [
  {
    slug: "jarvis",
    name: "Jarvis",
    href: "/demos/jarvis",
    poster: "/demos/jarvis/media/poster.png",
    bar: { long: "Live extract · fictional data", short: "Fictional data" },
    film: { src: "/demos/jarvis/media/jarvis-demo.mp4", poster: "/demos/jarvis/media/jarvis-demo-poster.jpg", length: "50 s" },
    kicker: "An IDE above agents",
    title: "The cockpit I built to run a fleet of Claude Code agents.",
    pitch:
      "Who is working, who is waiting on me, what is proven. A daemon, a visual brain, mods on Claude Code's plugin API and frugal CLIs, so many agents can work in parallel while I keep the decisions.",
    facts: [
      { figure: "801", text: "commits in six weeks", proof: "jarvis-commits" },
      { figure: "15", text: "mods on Claude Code's plugin API", proof: "jarvis-mods" },
      { figure: "~37", text: "command-line tools built for agents", proof: "jarvis-clis" },
    ],
  },
  {
    slug: "tanpi",
    name: "tanpi",
    href: "/demos/tanpi",
    poster: "/demos/tanpi/media/poster.png",
    bar: { long: "Live extract · fictional class", short: "Fictional class" },
    kicker: "An AI maths tutor, in a real classroom",
    title: "Built for one teacher and her middle-school class.",
    pitch:
      "Students practise in ten-minute sessions; the teacher sees who is stuck on what. The tutor guides with questions and never gives the answer. Every AI part has an eval harness and a cost ceiling.",
    facts: [
      { figure: "0", text: "answer leaks across the tutor’s 18 test cases", proof: "tanpi-tutor" },
      { figure: "0/40", text: "good answers refused by the calibrated grader", proof: "tanpi-grader" },
      { figure: "≈$45", text: "to generate and blind-review three of its four grade levels", proof: "tanpi-content" },
    ],
  },
  {
    slug: "atelier",
    name: "Atelier",
    href: "/demos/atelier",
    poster: "/demos/atelier/media/poster.png",
    bar: { long: "Live extract · the real book", short: "Real book" },
    kicker: "A writing studio for one novelist",
    title: "An interface made for a single person and a single book.",
    pitch:
      "A non-technical author revises her novel by talking to an agent; every change shows in the page, to accept, refuse or undo. Here it holds a book that tells my own AI journey, 2023 to now.",
    facts: [
      { figure: "191", text: "messages from the author, in 11 days", proof: "atelier-usage" },
      { figure: "1,250", text: "versions of the manuscript, each one undoable", proof: "atelier-usage" },
      { figure: "86", text: "commits to build the studio along the need", proof: "atelier-build" },
    ],
  },
];

export function demoBySlug(slug: string | null) {
  return demos.find((d) => d.slug === slug) ?? null;
}
