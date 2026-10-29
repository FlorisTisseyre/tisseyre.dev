import { notFound } from "next/navigation";
import { dict } from "@/i18n";
import type { Lang } from "@/i18n/config";
import { demoCleared } from "@/lib/clearance";

// The Jarvis demo: the real boards (brain, subject, commit review) as a static snapshot on fictional data, made by
// ./_snapshot/snapshot.mjs in both languages: public/demos/jarvis/ in English, public/demos/jarvis/fr/ in French (the
// boards' own language). The page only picks the snapshot of its language and gives it the room below the site's bar;
// the demo layer (public/demos/jarvis/demo/: tour, toasts, fictional world) follows the board page's <html lang>.
const brain: Record<Lang, string> = { en: "/demos/jarvis/cerveau/index.html", fr: "/demos/jarvis/fr/cerveau/index.html" };

export function JarvisDemoPage({ lang }: { lang: Lang }) {
  if (!demoCleared("jarvis")) notFound();
  return (
    <main className="flex-1 bg-[#07090d]">
      <iframe
        src={brain[lang]}
        title={dict(lang).demos.jarvis.frame}
        className="block w-full border-0"
        style={{ height: "calc(100dvh - 44px)" }}
      />
    </main>
  );
}
