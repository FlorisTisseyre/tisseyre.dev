"use client";
/* Ported from tanpi (src/components/prof/ChapterFilter.tsx), read-only copy for the showroom demo. */

import { t } from "@/app/demos/tanpi/_tanpi/i18n";
import Link from "@/app/demos/tanpi/_tanpi/shims/link";
import { useState } from "react";
import { Chip } from "@/app/demos/tanpi/_tanpi/components/ui/Chip";
import { Collapsible, matchesQuery, SearchField, useCollapsed } from "@/app/demos/tanpi/_tanpi/components/ui/Collapsible";
import { groupChaptersByStatus, type ChapterStatus } from "@/app/demos/tanpi/_tanpi/lib/progression";

export type ChapterFilterChapter = { code: string; title: string; status: ChapterStatus; changedAt?: string | null; position?: number | null; href: string };

export type ChapterFilterProps = {
  chapters: ChapterFilterChapter[];
  currentCode?: string;
  currentTitle?: string;
};

/** Choix du chapitre affiché : mêmes groupes que chez l'élève (vus, en cours, à venir) et recherche par titre. */
export function ChapterFilter({ chapters, currentCode, currentTitle }: ChapterFilterProps) {
  const [query, setQuery] = useState("");
  const collapse = useCollapsed("classe.replis");
  const visible = chapters.filter((c) => matchesQuery(query, c.title));
  const groups = groupChaptersByStatus(visible, (code) => chapters.find((c) => c.code === code));
  return (
    <Collapsible
      title={t("Chapitres", "Chapters")}
      aside={<span className="text-[#5c5a66] text-xs font-bold">{currentTitle ?? t("aucun", "none")}</span>}
      /* Demo: closed by default (the demo class only has data on one chapter). */
      open={collapse.isCollapsed("chapitres")}
      onToggle={() => collapse.toggle("chapitres")}
    >
      <div className="flex flex-col gap-3 pt-2">
        <SearchField className="max-w-md" value={query} onChange={setQuery} resultCount={query ? visible.length : undefined} placeholder={t("Chercher un chapitre", "Find a chapter")} />
        {groups
          .filter((g) => g.chapters.length > 0)
          .map((g) => (
            <div key={g.status} className="flex flex-col gap-2">
              <h3 className="text-[#5c5a66] text-xs font-extrabold">{g.title}</h3>
              <div className="flex flex-wrap gap-2">
                {g.chapters.map((c) => (
                  <Link key={c.code} href={c.href} className="inline-flex">
                    <Chip tap tone={c.code === currentCode ? "sun" : c.status === "current" ? "lilac" : c.status === "done" ? "mint" : "muted"}>
                      {c.title}
                    </Chip>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        {visible.length === 0 ? <p className="text-[#5c5a66] text-sm font-bold">{t("Aucun chapitre ne correspond.", "No chapter matches.")}</p> : null}
      </div>
    </Collapsible>
  );
}
