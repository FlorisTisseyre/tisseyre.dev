import { notFound } from "next/navigation";
import { dict } from "@/i18n";
import type { Lang } from "@/i18n/config";
import { demoCleared } from "@/lib/clearance";

// The Jarvis demo: the real boards (brain, subject, commit review) as a static snapshot on fictional data, under
// public/demos/jarvis/ (made by ./_snapshot/snapshot.mjs). The page only gives it the room below the site's bar; the
// page's language goes to the boards as ?lang= (they are in English for now).
export function JarvisDemoPage({ lang }: { lang: Lang }) {
  if (!demoCleared("jarvis")) notFound();
  return (
    <main className="flex-1 bg-[#07090d]">
      <iframe
        src={`/demos/jarvis/cerveau/index.html?lang=${lang}`}
        title={dict(lang).demos.jarvis.frame}
        className="block w-full border-0"
        style={{ height: "calc(100dvh - 44px)" }}
      />
    </main>
  );
}
