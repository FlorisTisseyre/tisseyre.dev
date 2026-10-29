// Facts about the site that do not change with the language. Words: src/i18n (site, demos).

export const site = {
  name: "Floris Tisseyre",
  url: "https://tisseyre.dev",
  email: "f.tisseyre@gmail.com",
  github: "https://github.com/FlorisTisseyre",
  // No LinkedIn URL in the CV sources yet: set it here and it shows up everywhere.
  linkedin: null as string | null,
  cvPdf: "/floris-tisseyre-cv.pdf",
};

export type DemoSlug = "jarvis" | "tanpi" | "atelier";

export type Demo = {
  slug: DemoSlug;
  name: string;
  /** Language-neutral path (localized where it is linked). */
  href: string;
  poster: string;
  /** Key facts: their words are in the dictionary under demos.<slug>.facts.<id>. */
  facts: { id: string; proof: string }[];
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
    film: { src: "/demos/jarvis/media/jarvis-demo.mp4", poster: "/demos/jarvis/media/jarvis-demo-poster.jpg", length: "50 s" },
    facts: [
      { id: "commits", proof: "jarvis-commits" },
      { id: "mods", proof: "jarvis-mods" },
      { id: "clis", proof: "jarvis-clis" },
    ],
  },
  {
    slug: "tanpi",
    name: "tanpi",
    href: "/demos/tanpi",
    poster: "/demos/tanpi/media/poster.png",
    facts: [
      { id: "tutor", proof: "tanpi-tutor" },
      { id: "grader", proof: "tanpi-grader" },
      { id: "content", proof: "tanpi-content" },
    ],
  },
  {
    slug: "atelier",
    name: "Atelier",
    href: "/demos/atelier",
    poster: "/demos/atelier/media/poster.png",
    facts: [
      { id: "messages", proof: "atelier-usage" },
      { id: "versions", proof: "atelier-usage" },
      { id: "commits", proof: "atelier-build" },
    ],
  },
];

export function demoBySlug(slug: string | null) {
  return demos.find((d) => d.slug === slug) ?? null;
}
