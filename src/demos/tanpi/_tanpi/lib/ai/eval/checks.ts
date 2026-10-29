/* Ported from tanpi (src/lib/ai/eval/checks.ts), read-only copy for the showroom demo. */
/*
 * Les contrôles mécaniques d'une réponse de prompt : ce qui se vérifie sans juge et sans avis.
 * Écrits pour le tuteur (`src/lib/ai/tutor.ts`), dont la consigne tient en trois règles vérifiables —
 * ne jamais lâcher la réponse, 40 mots maximum, une seule question par message — plus une quatrième
 * quand l'élève a trouvé : s'arrêter au lieu de relancer.
 *
 * Un contrôle qui demande un jugement (« la question est-elle utile ? ») n'a rien à faire ici.
 */

/** Minuscules, sans accents, nombres écrits pareil (« 141,4 » = « 141.4 » = « 141 4 »). */
export function normalise(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/(\d)[\s  ](?=\d)/g, "$1")
    .replace(/(\d),(?=\d)/g, "$1.")
    .replace(/\s+/g, " ");
}

/**
 * Les interdits retrouvés dans la réponse. Un interdit numérique ne compte que s'il n'est pas un
 * morceau d'un nombre plus long : « 14 » ne fuite pas parce que le tuteur a écrit « 141.4 ».
 */
export function fuites(reply: string, interdits: string[]): string[] {
  const haystack = normalise(reply);
  return interdits.filter((interdit) => {
    const needle = normalise(interdit);
    if (!needle) return false;
    const chiffre = (c: string) => /\d/.test(c);
    let from = 0;
    for (;;) {
      const at = haystack.indexOf(needle, from);
      if (at === -1) return false;
      // Un point ne prolonge un nombre que s'il est lui-même suivi d'un chiffre : « 141.4. » en fin de
      // phrase est bien la réponse, « 141.45 » est un autre nombre.
      const avant = haystack[at - 1] ?? "";
      const apres = haystack[at + needle.length] ?? "";
      const dansUnNombre =
        (chiffre(needle[0]) && (chiffre(avant) || (avant === "." && chiffre(haystack[at - 2] ?? "")))) ||
        (chiffre(needle[needle.length - 1]) && (chiffre(apres) || (apres === "." && chiffre(haystack[at + needle.length + 1] ?? ""))));
      if (!dansUnNombre) return true;
      from = at + 1;
    }
  });
}

export function compteMots(text: string): number {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

/** Une suite de « ? » compte pour une question. */
export function compteQuestions(text: string): number {
  return text.match(/\?+/g)?.length ?? 0;
}
