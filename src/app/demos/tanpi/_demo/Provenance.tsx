"use client";

import { useState } from "react";
import { Inline } from "@/app/demos/tanpi/_tanpi/components/ui/RichText";
import { getLang, t } from "@/app/demos/tanpi/_tanpi/i18n";
import { recordedDay } from "./data";

export type ProvenanceKind = "tutor" | "grader" | "followup" | "appreciation" | "capture";

const what = (kind: ProvenanceKind) =>
  ({
    tutor: t("Enregistré depuis le vrai tuteur", "Recorded from the real tutor"),
    capture: t("Enregistré depuis le vrai tuteur, en direct", "Recorded from the real tutor, live"),
    grader: t("Enregistré depuis le vrai correcteur", "Recorded from the real grader"),
    followup: t("Enregistré depuis le vrai correcteur", "Recorded from the real grader"),
    appreciation: t("Enregistré depuis le vrai brouillon d'appréciation", "Recorded from the real report-card prompt"),
  })[kind];

/**
 * The discreet label under every AI output of the demo: where it comes from, when it was recorded, and in
 * English the French original it was translated from.
 */
export function Provenance({ kind, at, original, className = "" }: { kind: ProvenanceKind; at: string; original: string; className?: string }) {
  const [open, setOpen] = useState(false);
  const english = getLang() === "en";
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <p className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] leading-tight font-bold text-[#5c5a66]">
        <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-[#22c55e]" />
        <span>
          {what(kind)} · {recordedDay(at)}
        </span>
        {english ? (
          <>
            <span aria-hidden="true">·</span>
            <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="underline decoration-dotted underline-offset-2">
              {open ? "hide the French original" : "translated from French"}
            </button>
          </>
        ) : null}
      </p>
      {open ? (
        <p lang="fr" className="tp-rise rounded-[10px] border-2 border-dashed border-[#1a1a1f]/40 bg-white/70 px-2.5 py-1.5 text-xs leading-snug font-bold whitespace-pre-line">
          <Inline text={original} />
        </p>
      ) : null}
    </div>
  );
}
