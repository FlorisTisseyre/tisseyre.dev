// Every claim on the site points to one of these receipts.
// Strength, strongest first: measured (a number you can recount or replay),
// artifact (a file, commit or capture you can open), declared (my word, from the CV).
// Rule: nothing goes in src/content/receipts without a source in the evidence inventory.
// A receipt's number is its rank in `facts` below: topic by topic, then in the order of its facts.ts.

import { facts as atelier } from "@/content/receipts/atelier/facts";
import { en as atelierEn } from "@/content/receipts/atelier/en";
import { fr as atelierFr } from "@/content/receipts/atelier/fr";
import { facts as career } from "@/content/receipts/career/facts";
import { en as careerEn } from "@/content/receipts/career/en";
import { fr as careerFr } from "@/content/receipts/career/fr";
import { facts as combine } from "@/content/receipts/combine/facts";
import { en as combineEn } from "@/content/receipts/combine/en";
import { fr as combineFr } from "@/content/receipts/combine/fr";
import { facts as deterministic } from "@/content/receipts/deterministic/facts";
import { en as deterministicEn } from "@/content/receipts/deterministic/en";
import { fr as deterministicFr } from "@/content/receipts/deterministic/fr";
import { facts as interfaces } from "@/content/receipts/interfaces/facts";
import { en as interfacesEn } from "@/content/receipts/interfaces/en";
import { fr as interfacesFr } from "@/content/receipts/interfaces/fr";
import { facts as jarvis } from "@/content/receipts/jarvis/facts";
import { en as jarvisEn } from "@/content/receipts/jarvis/en";
import { fr as jarvisFr } from "@/content/receipts/jarvis/fr";
import { facts as review } from "@/content/receipts/review/facts";
import { en as reviewEn } from "@/content/receipts/review/en";
import { fr as reviewFr } from "@/content/receipts/review/fr";
import { facts as site } from "@/content/receipts/site/facts";
import { facts as tanpi } from "@/content/receipts/tanpi/facts";
import { en as tanpiEn } from "@/content/receipts/tanpi/en";
import { fr as tanpiFr } from "@/content/receipts/tanpi/fr";
import { en as siteEn } from "@/content/receipts/site/en";
import { fr as siteFr } from "@/content/receipts/site/fr";
import { facts as craft } from "@/content/receipts/craft/facts";
import { en as craftEn } from "@/content/receipts/craft/en";
import { fr as craftFr } from "@/content/receipts/craft/fr";
import { facts as triangle } from "@/content/receipts/triangle/facts";
import { en as triangleEn } from "@/content/receipts/triangle/en";
import { fr as triangleFr } from "@/content/receipts/triangle/fr";
import { facts as literature } from "@/content/receipts/literature/facts";
import { en as literatureEn } from "@/content/receipts/literature/en";
import { fr as literatureFr } from "@/content/receipts/literature/fr";
import { facts as intake } from "@/content/receipts/intake/facts";
import { en as intakeEn } from "@/content/receipts/intake/en";
import { fr as intakeFr } from "@/content/receipts/intake/fr";
import { facts as bends } from "@/content/receipts/bends/facts";
import { en as bendsEn } from "@/content/receipts/bends/en";
import { fr as bendsFr } from "@/content/receipts/bends/fr";
import { facts as loop } from "@/content/receipts/loop/facts";
import { en as loopEn } from "@/content/receipts/loop/en";
import { fr as loopFr } from "@/content/receipts/loop/fr";
import { dict } from "@/i18n";
import { formatShortDate, localize, otherLang, type Lang } from "@/i18n/config";
import { typeset } from "@/i18n/typography";
import type { ProofFacts, ProofText, ResolvedProof } from "./proof-format";

export type { Proof, ProofFacts, ProofText, ResolvedProof, Strength } from "./proof-format";

export const facts = {
  ...jarvis,
  ...review,
  ...interfaces,
  ...combine,
  ...deterministic,
  ...tanpi,
  ...atelier,
  ...career,
  ...site,
  ...craft,
  ...triangle,
  ...literature,
  ...intake,
  ...bends,
  ...loop,
};

export type ProofId = keyof typeof facts;

const texts: Record<Lang, Partial<Record<ProofId, ProofText>>> = {
  en: { ...jarvisEn, ...reviewEn, ...interfacesEn, ...combineEn, ...deterministicEn, ...tanpiEn, ...atelierEn, ...careerEn, ...siteEn, ...craftEn, ...triangleEn, ...literatureEn, ...intakeEn, ...bendsEn, ...loopEn },
  // French with its no-break spaces (src/i18n/typography.ts), on /fr and wherever it stands in for English.
  fr: typeset({ ...jarvisFr, ...reviewFr, ...interfacesFr, ...combineFr, ...deterministicFr, ...tanpiFr, ...atelierFr, ...careerFr, ...siteFr, ...craftFr, ...triangleFr, ...literatureFr, ...intakeFr, ...bendsFr, ...loopFr }),
};

const ids = Object.keys(facts) as ProofId[];

export const isProofId = (id: string): id is ProofId => id in facts;

/** A receipt in one language; its text falls back to the other language (marked) until it is translated. */
export function getProof(id: string, lang: Lang): ResolvedProof | null {
  if (!isProofId(id)) return null;
  const f: ProofFacts = facts[id];
  const own = texts[lang][id];
  const text = own ?? texts[otherLang(lang)][id];
  if (!text) throw new Error(`Receipt "${id}" has no text in src/content/receipts/*/fr.ts nor en.ts`);
  const t = dict(lang).receipt;
  return {
    ...text,
    id,
    number: String(ids.indexOf(id) + 1).padStart(3, "0"),
    checked: f.checked,
    checkedLabel: formatShortDate(f.checked, lang),
    strength: f.strength,
    href: f.href ? localize(lang, f.href) : undefined,
    access: text.access ?? (f.access ? t.access[f.access] : t.onRequest),
    fallback: own ? undefined : true,
  };
}
