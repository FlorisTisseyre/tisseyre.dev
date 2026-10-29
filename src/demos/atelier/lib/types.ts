/** The book's data contract (src/content/book/README.md), as the interface reads it. */
import type { Lang } from "@/i18n/config";

export type BookMeta = {
  title: string;
  subtitle?: string;
  author: string;
  epigraph?: { text: string; source?: string };
  /** Names shown in the dialogue. */
  voices: { author: string; agent: string };
  /** The book is still placeholder content: a discreet ribbon says so. */
  placeholder?: boolean;
  /** Read by build-history.mjs only: versions older than this date are left out. */
  historyFrom?: string;
};

/** A chapter as written in `chapters/NN-slug.md`. `id` is the file name without `.md`. */
export type Chapter = { id: string; num: number; title: string; period: string; summary: string; body: string };

export type Character = {
  slug: string;
  name: string;
  /** Other ways the text names this character (presence is counted from these, case-insensitive). */
  aliases?: string[];
  role: string;
  summary?: string;
  evolution?: string;
  traits?: string;
  links?: { slug: string; text: string }[];
  arc?: { chapter: string; text: string }[];
  /** Image under /public, e.g. /demos/atelier/portraits/narrator.png. */
  portrait?: string;
};

export type PlotEvent = { date: string; title: string; text?: string; chapter: string; intensity?: number };
export type Plot = { summary: string; events: PlotEvent[] };

export type Proposal = { id: string; chapter: string; before: string; after: string; rationale: string; turn?: string };

export type Turn = {
  id: string;
  who: "author" | "agent";
  date: string;
  text: string;
  /** Chapter id the author was looking at ("Under your eyes"). */
  context?: string;
  /** Proposals this agent turn produced. */
  proposals?: string[];
  durationMs?: number;
};

export type HistoryFile = { chapter: string; previous?: string; status: string; before: string | null; after: string | null };
export type HistoryVersion = {
  sha: string;
  date: string;
  author: string;
  title: string;
  subject: string;
  body: string;
  dialogue: string[];
  files: HistoryFile[];
};
export type HistoryData = { versions: HistoryVersion[]; blobs: Record<string, string> };

export type BookData = {
  /** Language of the text read (the page's, or the other one while it is not translated yet). */
  lang: Lang;
  book: BookMeta;
  chapters: Chapter[];
  characters: Character[];
  plot: Plot;
  proposals: Proposal[];
  dialogue: Turn[];
};

/** A chapter's text at one point in time: what the interface diffs and reverts. */
export type Text = { title: string; body: string };

/** One version in the history, from git (`sha`) or made here in the browser (accept, revert). */
export type Version = {
  id: string;
  local: boolean;
  date: string;
  author: string;
  kind: "conversation" | "writing" | "revert";
  title: string;
  body: string;
  dialogue: string[];
  files: { chapter: string; before: Text | null; after: Text | null }[];
  /** Id of the version this one undoes. */
  reverts?: string;
};
