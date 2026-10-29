"use client";
/* eslint-disable react/no-unescaped-entities -- tanpi's French UI text, ported as is (tanpi turns this rule off). */
/* Ported from tanpi (src/components/student/ProgressionView.tsx), read-only copy for the showroom demo. */

import Link from "@/app/demos/tanpi/_tanpi/shims/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Chip } from "@/app/demos/tanpi/_tanpi/components/ui/Chip";
import { MAX_AHEAD_CHANTIERS } from "@/app/demos/tanpi/_tanpi/lib/badges/access";
import { palierLabel, type Palier } from "@/app/demos/tanpi/_tanpi/lib/badges/palier";
import { chapterGroupLabels } from "@/app/demos/tanpi/_tanpi/lib/progression";
import type { Niveau, Theme } from "@/app/demos/tanpi/_tanpi/lib/referentiel";
import { building, ChapterGrid, ChapterHeader, ChapterTile, useMedia } from "./badgeBits";

/*
 * Page de progression de l'élève : ses chapitres, dans l'ordre, en trois groupes (vus, en cours, à venir).
 * Chaque chapitre est son badge ; le bloc « en cours » porte le bouton de session. À l'ouverture,
 * l'ascenseur se place sur « en cours ». En bas des groupes, les liens vers les autres années.
 */

export type ChapterProgress = {
  code: string;
  title: string;
  theme: Theme;
  /** Nombre de compétences : la forme du badge. */
  k: number;
  status: "done" | "current" | "not_started";
  /** null : jamais joué. « curieux » : première session terminée. Novice et plus : badge acquis. */
  level: Palier | null;
  /** Plus haut palier jamais atteint : au-dessus de `level`, c'est qu'un cran a été perdu. */
  peak: Palier | null;
  /** Remplissage des parts du palier en construction (0, 0.5 ou 1 par compétence). */
  fills: number[];
  /** Jours avant l'échéance du badge acquis ; 0 ou moins = échéance passée ; null = pas de badge à faire vivre. */
  daysLeft: number | null;
  /** Le badge est au plancher : son échéance passe sans rien coûter, et on ne lui annonce donc aucune menace. */
  atFloor: boolean;
  /** Année du chapitre quand ce n'est pas celle de l'élève : une pastille le distingue sur la tuile. */
  otherYear?: Niveau;
};

export type ProgressionViewProps = {
  firstName: string;
  classLabel: string;
  streakDays: number;
  chapters: ChapterProgress[];
  /** Classe sans progression saisie : un seul groupe, tout est jouable. */
  openByDefault?: boolean;
  notice?: string;
  /** Fabrique le lien de la fiche d'un chapitre. */
  chapterHref?: (chapterCode: string) => string;
  /** Années précédentes, la plus proche d'abord : « Revoir la 5e », sous « Vus en classe ». */
  previousYears?: Niveau[];
  /** Années suivantes, la plus proche d'abord : « Aller voir la 3e », sous « À venir ». */
  nextYears?: Niveau[];
  /** Fabrique le lien de la page d'une année. */
  yearHref?: (niveau: Niveau) => string;
  /** Chapitres dont la fissure n'a jamais été montrée : elle se joue une fois, à l'ouverture. */
  /*
   * Crans tombés depuis la dernière visite de l'élève. Il n'était pas là quand c'est arrivé : sans cet
   * encart, il trouverait ses badges redescendus sans jamais savoir quand ni pourquoi.
   */
  fallen?: { chapterCode: string; title: string; from: Palier; to: Palier }[];
  /** Jours depuis la dernière session finie ; null s'il n'en a jamais fini. */
  awayDays?: number | null;
  /** Appelé une fois l'annonce lue, pour ne plus la refaire. */
  onFallenSeen?: (chapterCodes: string[]) => void;
  crackToShow?: string[];
  /** Appelé une fois la fissure jouée, pour ne plus la rejouer. */
  onCrackShown?: (chapterCodes: string[]) => void;
  /** Mots de la prof que l'élève n'a pas encore marqués « Vu » : en haut de la page, le plus récent d'abord. */
  comments?: { id: string; body: string }[];
  /** Appelé quand l'élève dit « Vu » : le mot quitte la progression et ne reste que dans son profil. */
  onCommentSeen?: (commentId: string) => void;
  /** Réponses à ses signalements, pas encore marquées « Vu » : c'est ce qui lui évite d'écrire un mail. */
  replies?: { id: string; body: string }[];
  /** Appelé quand l'élève dit « Vu » sur une réponse à signalement. */
  onReplySeen?: (flagId: string) => void;
};

/** Cassure de la pièce (tremblement, chute des fragments, repos écarté) : on attend la fin avant de noter que c'est vu. */
const CRACK_MS = 1650;

export function ProgressionView({
  firstName,
  classLabel,
  streakDays,
  chapters,
  openByDefault = false,
  notice,
  chapterHref = (c) => `/chapitre/${c}`,
  previousYears = [],
  nextYears = [],
  yearHref = (n) => `/annee/${n}`,
  fallen = [],
  awayDays = null,
  onFallenSeen,
  crackToShow = [],
  onCrackShown,
  comments = [],
  onCommentSeen,
  replies = [],
  onReplySeen,
}: ProgressionViewProps) {
  /* Classe sans progression saisie : les chapitres de l'année sont tous jouables, d'un bloc ; ceux des
     autres années gardent leur groupe, sinon un chapitre de 5e déjà vu passerait pour le chapitre du jour. */
  const allOpen = (c: ChapterProgress) => openByDefault && !c.otherYear;
  const seen = chapters.filter((c) => !allOpen(c) && c.status === "done");
  const current = chapters.filter((c) => allOpen(c) || c.status === "current");
  const upcoming = chapters.filter((c) => !allOpen(c) && c.status === "not_started");
  const anchor = useRef<HTMLElement>(null);
  /* Ascenseur calé sur « En cours » à l'ouverture, puis libre : un scroll-snap retenait l'élève dessus.
     Un mot de la prof passe devant : on reste en haut tant qu'il n'est pas lu. */
  useEffect(() => {
    if (seen.length && !comments.length) anchor.current?.scrollIntoView({ block: "start" });
  }, [seen.length, comments.length]);

  /* « Vu » retire le mot tout de suite : l'élève n'attend pas le serveur pour voir sa page se ranger. */
  const [seenComments, setSeenComments] = useState<string[]>([]);
  const unseen = comments.filter((c) => !seenComments.includes(c.id));
  const markSeen = (id: string) => {
    setSeenComments((s) => [...s, id]);
    onCommentSeen?.(id);
  };

  const [seenReplies, setSeenReplies] = useState<string[]>([]);
  const unseenReplies = replies.filter((r) => !seenReplies.includes(r.id));
  const markReplySeen = (id: string) => {
    setSeenReplies((s) => [...s, id]);
    onReplySeen?.(id);
  };

  const [fallenSeen, setFallenSeen] = useState(false);
  const readFallen = () => {
    setFallenSeen(true);
    onFallenSeen?.(fallen.map((f) => f.chapterCode));
  };

  /* Chutes jamais montrées : elles se jouent à l'ouverture, puis on les note vues. */
  const [cracking, setCracking] = useState<string[]>(crackToShow);
  useEffect(() => {
    if (!cracking.length) return;
    const id = setTimeout(() => {
      setCracking([]);
      onCrackShown?.(cracking);
    }, CRACK_MS);
    return () => clearTimeout(id);
  }, [cracking, onCrackShown]);

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-7 px-4 pt-6 sm:px-5 sm:pt-8">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl leading-none">Salut {firstName || "toi"}</h1>
          <p className="text-[#5c5a66] mt-1 text-sm font-bold">{classLabel}</p>
        </div>
        <Chip tone="sun">
          <FlameIcon /> {streakDays} {streakDays > 1 ? "jours" : "jour"}
        </Chip>
      </header>

      {notice ? <p className="rounded-[14px] border-2 border-[#1a1a1f] bg-[#ffd166] p-3 text-sm font-bold">{notice}</p> : null}

      {unseen.length ? (
        <section className="flex flex-col gap-3">
          <h2 className="font-display text-xl">{unseen.length > 1 ? "Des mots de ta prof" : "Un mot de ta prof"}</h2>
          {unseen.map((c) => (
            <CommentCard key={c.id} body={c.body} onSeen={() => markSeen(c.id)} />
          ))}
        </section>
      ) : null}

      {fallen.length && !fallenSeen ? <FallenNotice fallen={fallen} awayDays={awayDays} onRead={readFallen} /> : null}

      {unseenReplies.length ? (
        <section className="flex flex-col gap-3">
          <h2 className="font-display text-xl">{unseenReplies.length > 1 ? "Tes signalements" : "Ton signalement"}</h2>
          {unseenReplies.map((r) => (
            <CommentCard key={r.id} body={r.body} onSeen={() => markReplySeen(r.id)} />
          ))}
        </section>
      ) : null}

      {seen.length || (!openByDefault && previousYears.length) ? (
        <Group title={chapterGroupLabels().done} hint={seen.length ? "Tes badges vivent : révise-les avant de perdre un cran." : undefined}>
          {seen.length ? (
            <ChapterGrid>
              {seen.map((c) => (
                <ChapterTile key={c.code} chapter={c} href={chapterHref(c.code)} cracking={cracking.includes(c.code)} />
              ))}
            </ChapterGrid>
          ) : null}
          {openByDefault ? null : <YearLinks years={previousYears} label={(n) => `Revoir la ${n}`} yearHref={yearHref} />}
        </Group>
      ) : null}

      <section ref={anchor} className="flex flex-col gap-3" style={{ scrollMarginTop: 72 }}>
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-display text-xl">{openByDefault ? "Tous les chapitres" : chapterGroupLabels().current}</h2>
          {openByDefault ? <span className="text-[#5c5a66] text-xs font-bold">ta classe n'a pas encore de progression</span> : null}
        </div>
        {current.length ? (
          current.map((c) => <CurrentCard key={c.code} chapter={c} chapterHref={chapterHref(c.code)} cracking={cracking.includes(c.code)} />)
        ) : (
          <p className="card p-4 text-sm font-bold">Ta professeure n'a pas encore ouvert de chapitre. Tu peux déjà en découvrir un plus bas, ou y prendre de l'avance.</p>
        )}
        {openByDefault ? (
          <>
            <YearLinks years={previousYears} label={(n) => `Revoir la ${n}`} yearHref={yearHref} />
            <YearLinks years={nextYears} label={(n) => `Aller voir la ${n}`} yearHref={yearHref} />
          </>
        ) : null}
      </section>

      {upcoming.length || (!openByDefault && nextYears.length) ? (
        <Group
          title={chapterGroupLabels().not_started}
          hint={upcoming.length ? `Pas encore vus en classe : découvre-les quand tu veux, et gagne des badges sur ${MAX_AHEAD_CHANTIERS} chapitres d'avance à la fois.` : undefined}
        >
          {upcoming.length ? (
            <ChapterGrid>
              {upcoming.map((c) => (
                <ChapterTile key={c.code} chapter={c} href={chapterHref(c.code)} />
              ))}
            </ChapterGrid>
          ) : null}
          {openByDefault ? null : <YearLinks years={nextYears} label={(n) => `Aller voir la ${n}`} yearHref={yearHref} />}
        </Group>
      ) : null}
    </main>
  );
}

/** Les liens vers les autres années, en bas d'un groupe : une ligne par année, la plus proche d'abord. */
function YearLinks({ years, label, yearHref }: { years: Niveau[]; label: (niveau: Niveau) => string; yearHref: (niveau: Niveau) => string }) {
  if (!years.length) return null;
  return (
    <div className="flex flex-wrap gap-x-4">
      {years.map((n) => (
        <Link key={n} href={yearHref(n)} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-extrabold underline">
          {label(n)} <span aria-hidden="true">→</span>
        </Link>
      ))}
    </div>
  );
}

/* Un mot de la prof, avec son bouton « Vu » : lu une fois ici, il ne se retrouve plus que dans le profil. */
function CommentCard({ body, onSeen }: { body: string; onSeen: () => void }) {
  return (
    <div className="card flex flex-col gap-3 bg-[#e9e4ff] p-4">
      <p className="text-sm font-bold">{body}</p>
      <button type="button" onClick={onSeen} className="control pressable font-display inline-flex h-11 w-24 items-center justify-center bg-white text-base">
        Vu
      </button>
    </div>
  );
}

function Group({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col">
        <h2 className="font-display text-xl">{title}</h2>
        {hint ? <span className="text-[#5c5a66] text-xs font-bold">{hint}</span> : null}
      </div>
      {children}
    </section>
  );
}

/*
 * Ce qui est tombé pendant l'absence. Le ton est un constat, pas un reproche : l'élève revient, c'est
 * déjà ça, et ce qu'il a su, il le sait encore à peu près — les exercices du palier repris sont ceux
 * qu'il réussissait. L'annonce ne se fait qu'une fois, sinon elle devient un mur à chaque ouverture.
 */
function FallenNotice({ fallen, awayDays, onRead }: { fallen: { chapterCode: string; title: string; from: Palier; to: Palier }[]; awayDays: number | null; onRead: () => void }) {
  return (
    <section className="card flex flex-col gap-3 p-4">
      <div>
        <h2 className="font-display text-xl">{awayDays && awayDays >= 2 ? `Tu as été absent ${awayDays} jours` : "Pendant ton absence"}</h2>
        <p className="text-[#5c5a66] mt-1 text-sm font-bold">
          {fallen.length > 1 ? `${fallen.length} badges sont redescendus d'un cran.` : "Un badge est redescendu d'un cran."} Tu les connais déjà : ça remonte vite.
        </p>
      </div>
      <ul className="flex flex-col gap-2 text-sm font-bold">
        {fallen.map((f) => (
          <li key={f.chapterCode} className="flex flex-wrap items-center gap-2">
            <span>{f.title}</span>
            <span className="text-[#5c5a66] text-xs">
              {palierLabel(f.from)} → {palierLabel(f.to)}
            </span>
          </li>
        ))}
      </ul>
      <button type="button" onClick={onRead} className="control min-h-11 self-start bg-[#ffd166] px-4 text-sm font-extrabold pressable">
        Je les reprends
      </button>
    </section>
  );
}

function CurrentCard({ chapter, chapterHref, cracking }: { chapter: ChapterProgress; chapterHref: string; cracking: boolean }) {
  // Sommet atteint : plus rien à construire, la session ne fait plus que réviser le chapitre.
  const atTop = building(chapter.level) === null;
  /* Toujours au-dessus des tuiles de la grille : le chapitre du jour est la plus grosse pièce de la page. */
  const size = useMedia("(min-width: 640px)") ? 176 : 128;
  return (
    <Link href={chapterHref} className="card pressable flex flex-col gap-4 p-4">
      <ChapterHeader chapter={chapter} size={size} cracking={cracking} />
      <span className={`control font-display flex h-14 items-center justify-center text-lg ${atTop ? "bg-[#e9e4ff] text-[#1a1a1f]" : "bg-[#ffd166] text-[#1a1a1f]"}`}>
        {atTop ? "Réviser · 10 min" : "Session · 10 min"}
      </span>
    </Link>
  );
}

function FlameIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 1-3s1 2 2 2c0-4 1-7 2-10z" />
    </svg>
  );
}
