import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { demoCleared } from "@/lib/clearance";

// The Jarvis demo: the real boards (brain, subject, commit review) as a static snapshot on fictional data, under
// public/demos/jarvis/ (made by ./_snapshot/snapshot.mjs). The page only gives it the room below the site's bar.

export const metadata: Metadata = {
  title: "Jarvis — live demo",
  description:
    "Walk through Jarvis, the system Floris Tisseyre built on top of Claude Code to run ten agents and more in parallel: the brain, a subject, the proof-based review of agent commits. Real interface, fictional data.",
  openGraph: {
    title: "Jarvis — an IDE above agents (live demo)",
    images: [{ url: "/demos/jarvis/media/poster.png", width: 1600, height: 1000 }],
  },
};

export default function JarvisDemo() {
  if (!demoCleared("jarvis")) notFound();
  return (
    <main className="flex-1 bg-[#07090d]">
      <iframe
        src="/demos/jarvis/cerveau/index.html"
        title="Jarvis brain — live demo on fictional data"
        className="block w-full border-0"
        style={{ height: "calc(100dvh - 44px)" }}
      />
    </main>
  );
}
