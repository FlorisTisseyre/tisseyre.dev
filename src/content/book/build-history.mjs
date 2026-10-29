#!/usr/bin/env node
// Builds history.json, the version history shown in /demos/atelier, from the real git log of ./chapters/.
// One commit touching a chapter = one version. Chapter texts are stored once per git blob and referenced by id.
// Usage: node src/content/book/build-history.mjs   (see README.md in this folder)
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "history.json");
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

const book = JSON.parse(readFileSync(join(here, "book.json"), "utf8"));
const from = book.historyFrom ? new Date(book.historyFrom) : null;
const chapters = relative(root, join(here, "chapters")).split("\\").join("/");
const EMPTY = /^0+$/;
const RS = "\x1e";
const US = "\x1f";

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
  chapters,
]);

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
const isChapter = (path) => path.startsWith(`${chapters}/`) && path.endsWith(".md");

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
    if (kind === "A") born.add(chapterId(path));
    if (from && kind === "D" && !born.has(chapterId(path))) continue;
    if (before) wanted.add(before);
    if (after) wanted.add(after);
    files.push({
      chapter: chapterId(path),
      ...(previous ? { previous: chapterId(previous) } : {}),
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

// Every blob in one `git cat-file --batch` call (one process, whatever the size of the history).
const blobs = {};
if (wanted.size) {
  const ids = [...wanted];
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
}

writeFileSync(out, `${JSON.stringify({ versions, blobs }, null, 1)}\n`);
console.log(`build-history: ${versions.length} versions, ${Object.keys(blobs).length} texts → ${relative(root, out)}`);
