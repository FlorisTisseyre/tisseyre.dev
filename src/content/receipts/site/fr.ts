// Reçus sur ce site : les textes en français, la source. L'anglais (en.ts) en est traduit à chaque commit.
// Mêmes ids que facts.ts ; un reçu absent d'ici s'affiche en anglais sur /fr.

import type { ProofText } from "@/lib/proof-format";
import type { facts } from "./facts";

export const fr: Partial<Record<keyof typeof facts, ProofText>> = {
  "receipt-format": {
    claim: "Chaque reçu de ce site a les mêmes champs : l’affirmation, sa source, la méthode quand elle compte, une référence, la date de vérification, sa force (mesuré, artefact, déclaré) et qui peut voir la preuve.",
    chip: "source",
    source: "Le type de reçu de ce site et le fichier des reçus",
    ref: "src/lib/proof-format.ts, src/content/receipts/",
  },
  "receipt-build-check": {
    claim: "Les pages citent les reçus par id ; un id inconnu lève une erreur au rendu, donc le build statique échoue et le site ne se déploie pas.",
    chip: "source",
    source: "Le composant Receipt de ce site",
    ref: "src/components/Receipt.tsx",
  },
};
