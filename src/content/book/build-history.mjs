#!/usr/bin/env node
// Builds <lang>/history.json, the version history shown in /fr/demos/atelier (fr) and /demos/atelier (en), from the
// real git log of <lang>/chapters/. One commit touching a chapter = one version. Chapter texts are stored once per git
// blob and referenced by id.
// Usage: node src/content/book/build-history.mjs   (see README.md in this folder)
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const LANGS = ["fr", "en"];
// Folders (relative to here) where a language's chapters lived before. The English book was written in ./chapters/ on
// the night of 29 October 2026, then moved to ./en/chapters/ when French became the source: its history follows.
const LEGACY = { en: ["chapters"] };

const git = (args, options = {}) => execFileSync("git", args, { cwd: here, maxBuffer: 512 * 1024 * 1024, ...options });
const text = (args) => git(args, { encoding: "utf8" });

let root;
try {
  root = text(["rev-parse", "--show-toplevel"]).trim();
} catch {
  console.warn("build-history: not a git checkout, history.json kept as committed.");
  process.exit(0);
}
// A shallow clone (CI, Vercel) only sees the last commits: regenerating would truncate the history.
if (text(["rev-parse", "--is-shallow-repository"]).trim() === "true") {
  console.warn("build-history: shallow clone, history.json kept as committed.");
  process.exit(0);
}

const EMPTY = /^0+$/;
const RS = "\x1e";
const US = "\x1f";
const rel = (...parts) => relative(root, join(here, ...parts)).split("\\").join("/");

/** Conventional-commit prefix dropped, first letter up: "docs(book): split the opening" → "Split the opening". */
const titleOf = (subject) => {
  const t = subject.replace(/^[a-z]+(\([^)]*\))?!?:\s*/i, "").trim();
  return t ? t[0].toUpperCase() + t.slice(1) : subject;
};
/** Body without its trailer block (Dialogue:, Refs, Co-Authored-By…). */
const bodyOf = (body) => {
  const paragraphs = body.trim().split(/\n\s*\n/);
  const last = paragraphs.at(-1) ?? "";
  if (last && last.split("\n").every((l) => /^[A-Za-z][\w-]*:\s/.test(l) || /^Refs\s/.test(l))) paragraphs.pop();
  return paragraphs.join("\n\n").trim();
};
const chapterId = (path) => path.split("/").pop().replace(/\.md$/, "");
const folderOf = (path) => path.slice(0, path.lastIndexOf("/"));

/** Every blob in one `git cat-file --batch` call (one process, whatever the size of the history). */
function readBlobs(ids) {
  const blobs = {};
  if (!ids.length) return blobs;
  const buffer = git(["-C", root, "cat-file", "--batch"], { input: `${ids.join("\n")}\n` });
  let at = 0;
  while (at < buffer.length) {
    const eol = buffer.indexOf(10, at);
    const [id, type, size] = buffer.subarray(at, eol).toString("utf8").split(" ");
    if (type !== "blob") throw new Error(`build-history: ${id} is ${type}`);
    const start = eol + 1;
    const end = start + Number(size);
    blobs[id] = buffer.subarray(start, end).toString("utf8");
    at = end + 1;
  }
  return blobs;
}

function build(lang) {
  const out = join(here, lang, "history.json");
  // A language not written yet (no book.json) still gets its file: the history of the chapters already committed.
  const book = existsSync(join(here, lang, "book.json")) ? JSON.parse(readFileSync(join(here, lang, "book.json"), "utf8")) : {};
  const from = book.historyFrom ? new Date(book.historyFrom) : null;
  const folders = [rel(lang, "chapters"), ...(LEGACY[lang] ?? []).map((f) => rel(f))];
  /** A chapter file of this language: directly in one of its folders (an id is a file name, no deeper level). */
  const isChapter = (path) => path.endsWith(".md") && folders.includes(folderOf(path));

  const log = text([
    "-C",
    root,
    "log",
    "--reverse",
    "--no-merges",
    "-M",
    "--raw",
    "--no-abbrev",
    `--format=${RS}%H${US}%aI${US}%an${US}%s${US}%b${US}%(trailers:key=Dialogue,valueonly,separator=%x2c)${US}`,
    "--",
    ...folders,
  ]);

  const versions = [];
  const wanted = new Set();
  // With historyFrom, a chapter born before the window (e.g. a placeholder page) and deleted inside it never shows.
  const born = new Set();
  for (const chunk of log.split(RS).slice(1)) {
    const [sha, date, author, subject, body, dialogue, raw = ""] = chunk.split(US);
    if (from && new Date(date) < from) continue;
    const files = [];
    for (const line of raw.split("\n")) {
      if (!line.startsWith(":")) continue;
      const [meta, ...paths] = line.split("\t");
      const [, , oldBlob, newBlob, status] = meta.split(" ");
      const kind = status[0];
      const before = EMPTY.test(oldBlob) ? null : oldBlob;
      const after = EMPTY.test(newBlob) ? null : newBlob;
      const path = paths.at(-1);
      const previous = kind === "R" || kind === "C" ? paths[0] : undefined;
      if (!isChapter(path) && !(previous && isChapter(previous))) continue;
      // The same text moved to another folder of the language (./chapters/ → ./en/chapters/): not a version.
      if (previous && before === after && chapterId(previous) === chapterId(path) && folderOf(previous) !== folderOf(path)) continue;
      if (kind === "A") born.add(chapterId(path));
      if (from && kind === "D" && !born.has(chapterId(path))) continue;
      if (before) wanted.add(before);
      if (after) wanted.add(after);
      files.push({
        chapter: chapterId(path),
        ...(previous && chapterId(previous) !== chapterId(path) ? { previous: chapterId(previous) } : {}),
        status: kind,
        before,
        after,
      });
    }
    if (!files.length) continue;
    versions.push({
      sha,
      date,
      author,
      title: titleOf(subject),
      subject,
      body: bodyOf(body),
      dialogue: dialogue
        .split(",")
        .map((d) => d.trim())
        .filter(Boolean),
      files,
    });
  }

  const blobs = readBlobs([...wanted]);
  writeFileSync(out, `${JSON.stringify({ versions, blobs }, null, 1)}\n`);
  console.log(`build-history: ${lang}, ${versions.length} versions, ${Object.keys(blobs).length} texts → ${relative(root, out)}`);
}

for (const lang of LANGS) build(lang);
