/* Ported from tanpi (src/lib/figures/description.ts), read-only copy for the showroom demo. */
/**
 * Ce qu'un lecteur d'écran dit de la figure. Un élève qui n'y voit rien doit entendre les mêmes
 * informations qu'un élève qui la regarde : c'est le pendant accessible du dessin, pas un résumé.
 */
import { frenchNumber } from "./geometry";
import { plainLabel } from "./label";
import type { FigureSpec } from "./types";

const solideNames: Record<string, string> = {
  pave: "pavé droit",
  cube: "cube",
  cylindre: "cylindre",
  cone: "cône",
  pyramide: "pyramide",
  boule: "boule",
  prisme: "prisme droit",
};

function join(parts: (string | undefined | false)[]): string {
  return parts.filter(Boolean).join(", ");
}

function pointName(p: { nom?: string; x: number; y: number }): string {
  return `${p.nom ? `${p.nom} ` : ""}(${frenchNumber(p.x)} ; ${frenchNumber(p.y)})`;
}

export function figureDescription(spec: FigureSpec): string {
  switch (spec.type) {
    case "droite": {
      const points = (spec.points ?? []).map((p) => `${p.label ? `${plainLabel(p.label)} ` : ""}${p.inconnu ? "à trouver" : frenchNumber(p.x)}`);
      return join([`Droite graduée de ${frenchNumber(spec.min)} à ${frenchNumber(spec.max)} de ${frenchNumber(spec.pas)} en ${frenchNumber(spec.pas)}`, points.length ? `points : ${points.join(", ")}` : ""]);
    }
    case "repere": {
      const nomme = (p: { x: number; y: number; nom?: string }) =>
        spec.xLabels?.[Math.round(p.x) - 1] ? `${spec.xLabels[Math.round(p.x) - 1]} : ${frenchNumber(p.y)}` : pointName(p);
      const points = (spec.points ?? []).map(nomme);
      const droites = (spec.droites ?? []).map((d) => `droite d'équation y = ${frenchNumber(d.a)}x ${d.b < 0 ? "−" : "+"} ${frenchNumber(Math.abs(d.b))}`);
      const courbe = spec.courbe ? `courbe passant par ${spec.courbe.points.map(pointName).join(", ")}` : "";
      return join([`Repère, abscisse ${plainLabel(spec.xLabel ?? "x")}, ordonnée ${plainLabel(spec.yLabel ?? "y")}`, points.length ? `points : ${points.join(", ")}` : "", ...droites, courbe]);
    }
    case "polygone": {
      const noms = spec.sommets.map((s) => s.nom).filter(Boolean);
      const cotes = (spec.cotes ?? []).filter((c) => c.label).map((c) => `${spec.sommets[c.de]?.nom ?? ""}${spec.sommets[c.a]?.nom ?? ""} = ${plainLabel(c.label ?? "")}`);
      const droits = (spec.anglesDroits ?? []).map((i) => `angle droit en ${spec.sommets[i]?.nom ?? i + 1}`);
      return join([
        noms.length === spec.sommets.length ? `Figure ${noms.join("")}` : `Figure à ${spec.sommets.length} côtés`,
        spec.interieur ? plainLabel(spec.interieur) : "",
        ...(spec.cercles ?? []).map((c) => `cercle${typeof c.centre === "number" && spec.sommets[c.centre]?.nom ? ` de centre ${spec.sommets[c.centre].nom}` : typeof c.centre !== "number" && c.centre.nom ? ` de centre ${c.centre.nom}` : ""}${c.label ? `, ${plainLabel(c.label)}` : ""}`),
        ...droits,
        cotes.length ? `longueurs : ${cotes.join(", ")}` : "",
      ]);
    }
    case "barres":
      return join([spec.colle ? "Histogramme" : "Diagramme en barres", spec.yLabel ? plainLabel(spec.yLabel) : "", ...spec.barres.map((b) => `${plainLabel(b.label)} : ${b.inconnue ? "à trouver" : frenchNumber(b.valeur)}`)]);
    case "tableau":
      return join(["Tableau", ...(spec.entetes ? [spec.entetes.map(plainLabel).join(" | ")] : []), ...spec.lignes.map((l) => l.map(plainLabel).join(" | "))]);
    case "solide":
      return join([`${solideNames[spec.solide] ?? spec.solide}${spec.nom ? ` ${spec.nom}` : ""}`, spec.longueur && `longueur ${plainLabel(spec.longueur)}`, spec.largeur && `largeur ${plainLabel(spec.largeur)}`, spec.hauteur && `hauteur ${plainLabel(spec.hauteur)}`, spec.rayon && `rayon ${plainLabel(spec.rayon)}`]);
    case "quadrillage": {
      const points = (spec.points ?? []).map((p) => `${p.nom ? `${p.nom} ` : ""}à ${frenchNumber(p.x)} carreaux de la gauche et ${frenchNumber(p.y)} du bas`);
      const trajets = (spec.trajets ?? []).map((t) => `trajet de ${frenchNumber(Math.abs(t.dx))} carreaux vers la ${t.dx < 0 ? "gauche" : "droite"} et ${frenchNumber(Math.abs(t.dy))} vers le ${t.dy < 0 ? "bas" : "haut"}`);
      const fleches = (spec.fleches ?? []).map((f) => `flèche${f.label ? ` ${plainLabel(f.label)}` : ""}`);
      return join([`Quadrillage de ${frenchNumber(spec.colonnes)} sur ${frenchNumber(spec.rangees)} carreaux`, (spec.motifs ?? []).length ? `${spec.motifs!.length} motif${spec.motifs!.length > 1 ? "s" : ""}` : "", ...points, ...trajets, ...fleches]);
    }
    case "scratch":
      // Ce qui est dans une boucle se dit « dedans » : l'emboîtement s'entend comme il se voit.
      return `Programme Scratch : ${spec.blocs.map((b) => `${b.niveau ? `${"dedans, ".repeat(b.niveau)}` : ""}${b.vide ? "bloc à trouver" : plainLabel(b.texte)}`).join(" ; ")}`;
    case "secteurs": {
      const marquees = spec.parts.filter((p) => p.marque).length;
      return join([`${spec.roue ? "Roue" : "Disque"} à ${spec.parts.length} secteurs`, marquees ? `${marquees} marqué${marquees > 1 ? "s" : ""}` : "", ...spec.parts.filter((p) => p.label).map((p) => plainLabel(p.label ?? ""))]);
    }
  }
}
