#!/usr/bin/env node
// French is the source, English is derived. This tool says which English units are behind their French source,
// and records which French text each English unit was translated from (src/i18n/lock.jsonl).
//
//   node scripts/i18n.mjs status [--rev <rev>] [--json] [--text] [--all] [--count]   always exits 0
//   node scripts/i18n.mjs check  [--rev <rev>]                             exits 1 while any English is behind its French
//   node scripts/i18n.mjs lock   [--rev <rev>] (<id>… | --adopt)
//   node scripts/i18n.mjs commit "<what>"                                  commits English + lock only
//
// Units (id → French source → English):
//   cases/<slug>, articles/<slug>   src/content/<kind>/<slug>/fr.mdx → en.mdx (whole file)
//   ui:<key.path>                   src/i18n/fr.ts → src/i18n/en.ts (one string)
//   receipt:<id>                    src/content/receipts/<topic>/fr.ts → en.ts (one receipt's texts)
//   book/<name>, book/chapters/<id> src/content/book/fr/<file> → en/<file> (whole file; listed by src/content/book/i18n.mjs)
// States: ok · stale (French changed since the lock) · missing (no English) · adopt (both written, never locked:
// recorded as in sync, nothing to translate) · orphan (French gone: delete the English) · source-missing (English
// only: the French is still to write; not the translator's job).
// --rev reads the French as committed at <rev> (HEAD for the translator), so uncommitted French edits are ignored.
// Nothing here blocks a build: an English UI key or receipt that lags shows its French on the English site
// (src/i18n/index.ts, src/lib/proofs.ts). `check` is the strict gate, for agents and the translator's last step.
// Node ≥ 22.18 (type stripping): the .ts sources are imported as they are, so they only `import type`.

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { bookEnglish, bookHistory, bookUnits } from "../src/content/book/i18n.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
// One JSON object per line, sorted, merged by git as a union (.gitattributes): branches that lock different units
// never conflict. A unit locked on two branches can come back twice: any line matching its French counts, and the
// next `lock` keeps one.
const LOCK = "src/i18n/lock.jsonl";
const KINDS = ["cases", "articles"];

const git = (args, input) =>
  execFileSync("git", ["-C", ROOT, ...args], { input, maxBuffer: 256 * 1024 * 1024, stdio: ["pipe", "pipe", "pipe"] });

/** Short content hash. For a file it is the git blob id (abbreviated), so `git cat-file -p <hash>` shows that text. */
const blobHash = (text) => {
  const buf = Buffer.from(text, "utf8");
  return createHash("sha1").update(`blob ${buf.length}\0`).update(buf).digest("hex").slice(0, 12);
};
const valueHash = (value) => createHash("sha1").update(canonical(value)).digest("hex").slice(0, 12);
const canonical = (v) =>
  Array.isArray(v) ? `[${v.map(canonical).join(",")}]` : v && typeof v === "object"
    ? `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${canonical(v[k])}`).join(",")}}`
    : JSON.stringify(v);

// ---------------------------------------------------------------------------------------------------------------
// Sources: the working tree, or the files as committed at a revision (French only).

const receiptTopics = () =>
  readdirSync(join(ROOT, "src/content/receipts"), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();

const entryFolders = () =>
  KINDS.flatMap((kind) =>
    readdirSync(join(ROOT, "src/content", kind), { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => ({ kind, slug: d.name })),
  );

/** French source paths (relative), every kind. */
const frenchPaths = () => [
  "src/i18n/fr.ts",
  ...receiptTopics().map((t) => `src/content/receipts/${t}/fr.ts`),
  ...entryFolders().map(({ kind, slug }) => `src/content/${kind}/${slug}/fr.mdx`),
  ...bookUnits(ROOT).map((u) => u.frPath),
];

class Tree {
  /** rev: null = working tree. */
  constructor(rev) {
    this.rev = rev;
    this.files = null;
    this.tmp = null;
    this.modules = new Map();
    if (rev) {
      const paths = frenchPaths();
      const listed = new Set(git(["ls-tree", "-r", "--name-only", rev, "--", ...new Set(paths.map((p) => dirname(p)))]).toString().split("\n"));
      const wanted = paths.filter((p) => listed.has(p));
      this.files = new Map();
      if (wanted.length) {
        const out = git(["cat-file", "--batch"], wanted.map((p) => `${rev}:${p}`).join("\n") + "\n");
        let at = 0;
        for (const p of wanted) {
          const eol = out.indexOf(10, at);
          const [, type, size] = out.subarray(at, eol).toString().split(" ");
          if (type !== "blob") throw new Error(`${rev}:${p} is not a file`);
          const start = eol + 1;
          this.files.set(p, out.subarray(start, start + Number(size)).toString("utf8"));
          at = start + Number(size) + 1;
        }
      }
    }
  }
  has(path) {
    return this.files ? this.files.has(path) : existsSync(join(ROOT, path));
  }
  read(path) {
    if (this.files) return this.files.get(path) ?? null;
    return existsSync(join(ROOT, path)) ? readFileSync(join(ROOT, path), "utf8") : null;
  }
  /** A .ts data module's export, from this tree. */
  async module(path, name) {
    if (!this.has(path)) return undefined;
    if (!this.modules.has(path)) {
      let file = join(ROOT, path);
      if (this.files) {
        this.tmp ??= mkdtempSync(join(tmpdir(), "i18n-"));
        file = join(this.tmp, path);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, this.read(path));
      }
      this.modules.set(path, await import(pathToFileURL(file).href));
    }
    return this.modules.get(path)[name];
  }
  close() {
    if (this.tmp) rmSync(this.tmp, { recursive: true, force: true });
  }
}

const work = new Tree(null);

/** Leaves of a dictionary: "a.b.0.c" → value (strings, numbers, booleans). */
function leaves(obj, prefix = "", out = new Map()) {
  if (obj === undefined || obj === null) return out;
  if (typeof obj !== "object") return out.set(prefix, obj);
  for (const [k, v] of Object.entries(obj)) leaves(v, prefix ? `${prefix}.${k}` : k, out);
  return out;
}

/** Every unit, with its French (from `fr`, a Tree) and English (working tree) values. */
async function units(fr) {
  const out = [];
  for (const { kind, slug } of entryFolders()) {
    const frPath = `src/content/${kind}/${slug}/fr.mdx`;
    const enPath = `src/content/${kind}/${slug}/en.mdx`;
    out.push({ id: `${kind}/${slug}`, type: "entry", frPath, enPath, fr: fr.read(frPath), en: work.read(enPath) });
  }
  // The book: whole files too (src/content/book/i18n.mjs says which).
  for (const { id, frPath, enPath } of bookUnits(ROOT)) out.push({ id, type: "entry", frPath, enPath, fr: fr.read(frPath), en: work.read(enPath) });
  const frUi = leaves(await fr.module("src/i18n/fr.ts", "fr"));
  const enUi = leaves(await work.module("src/i18n/en.ts", "en"));
  for (const key of new Set([...frUi.keys(), ...enUi.keys()])) {
    out.push({ id: `ui:${key}`, type: "ui", key, frPath: "src/i18n/fr.ts", enPath: "src/i18n/en.ts", fr: frUi.get(key), en: enUi.get(key) });
  }
  for (const topic of receiptTopics()) {
    const frPath = `src/content/receipts/${topic}/fr.ts`;
    const enPath = `src/content/receipts/${topic}/en.ts`;
    const f = (await fr.module(frPath, "fr")) ?? {};
    const e = (await work.module(enPath, "en")) ?? {};
    for (const id of new Set([...Object.keys(f), ...Object.keys(e)])) {
      out.push({ id: `receipt:${id}`, type: "receipt", key: id, frPath, enPath, fr: f[id], en: e[id] });
    }
  }
  return out;
}

const hashOf = (u) => (u.fr === undefined || u.fr === null ? null : u.type === "entry" ? blobHash(u.fr) : valueHash(u.fr));

/** id → its lock lines (usually one). */
function readLock() {
  const lock = {};
  if (!existsSync(join(ROOT, LOCK))) return lock;
  for (const line of readFileSync(join(ROOT, LOCK), "utf8").split("\n")) {
    if (!line.trim()) continue;
    const { id, ...entry } = JSON.parse(line);
    (lock[id] ??= []).push(entry);
  }
  return lock;
}

/** The line of a unit that matches its French, else its last one. */
const lockOf = (lock, u) => lock[u.id]?.find((e) => e.fr === hashOf(u)) ?? lock[u.id]?.at(-1);

function writeLock(lock) {
  const lines = Object.keys(lock)
    .sort()
    .map((id) => JSON.stringify({ id, ...(Array.isArray(lock[id]) ? lock[id].at(-1) : lock[id]) }));
  // e.g. {"id":"cases/jarvis","fr":"1a99dc207efc","at":"43ece39…"}: fr = hash of the French translated, at = its commit.
  writeFileSync(join(ROOT, LOCK), lines.length ? `${lines.join("\n")}\n` : "");
}

function stateOf(u, lock) {
  const hasFr = u.fr !== undefined && u.fr !== null;
  const hasEn = u.en !== undefined && u.en !== null;
  const locked = lockOf(lock, u);
  if (!hasFr) return hasEn ? (locked ? "orphan" : "source-missing") : null;
  if (!hasEn) return "missing";
  if (!locked) return "adopt";
  return locked.fr === hashOf(u) ? "ok" : "stale";
}

const TODO = ["stale", "missing", "orphan", "adopt"];

// ---------------------------------------------------------------------------------------------------------------

function parse(argv) {
  const opts = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--rev") opts.rev = argv[++i];
    else if (a.startsWith("--")) opts[a.slice(2)] = true;
    else opts._.push(a);
  }
  return opts;
}

const resolveRev = (rev) => (rev ? git(["rev-parse", "--verify", `${rev}^{commit}`]).toString().trim() : null);

async function status(opts) {
  const rev = resolveRev(opts.rev);
  const fr = rev ? new Tree(rev) : work;
  const lock = readLock();
  const all = (await units(fr)).map((u) => ({ ...u, state: stateOf(u, lock) })).filter((u) => u.state);
  const summary = Object.fromEntries(["ok", ...TODO, "source-missing"].map((s) => [s, all.filter((u) => u.state === s).length]));
  const todo = all.filter((u) => TODO.includes(u.state));
  const previous = new Map(); // at → Tree
  const describe = async (u) => {
    const item = { id: u.id, type: u.type, state: u.state, fr: u.frPath, en: u.enPath, hash: hashOf(u) };
    const at = lockOf(lock, u)?.at;
    if (at) item.at = at;
    if (u.type === "entry" && u.state === "stale" && at) item.diff = `git diff ${at.slice(0, 12)} ${rev ? rev.slice(0, 12) : ""} -- ${u.frPath}`.replace("  ", " ");
    if (opts.text && u.type !== "entry") {
      item.frText = u.fr;
      if (u.en !== undefined) item.enText = u.en;
      if (u.state === "stale" && at) {
        try {
          if (!previous.has(at)) previous.set(at, new Tree(at));
          const before = (await units(previous.get(at))).find((x) => x.id === u.id);
          if (before?.fr !== undefined) item.frBefore = before.fr;
        } catch {
          // that commit is gone (rebased away): the current English is the reference
        }
      }
    }
    return item;
  };
  if (opts.count) {
    // For the commit hook: how many units the translator has to handle (0 = do not launch it).
    console.log(todo.length);
    if (fr !== work) fr.close();
    return;
  }
  const items = [];
  for (const u of todo) items.push(await describe(u));
  if (opts.json) {
    const sourceMissing = opts.all ? all.filter((u) => u.state === "source-missing").map((u) => u.id) : undefined;
    process.stdout.write(`${JSON.stringify({ rev, summary, todo: items, sourceMissing }, null, 1)}\n`);
  } else {
    const n = (s) => summary[s];
    const work_ = n("stale") + n("missing") + n("orphan");
    console.log(
      `i18n${rev ? ` @ ${rev.slice(0, 7)}` : ""}: ${work_ ? `${work_} to translate (${n("stale")} stale, ${n("missing")} missing, ${n("orphan")} orphan)` : "nothing to translate"}` +
        `${n("adopt") ? `, ${n("adopt")} to adopt` : ""} · ${n("ok")} ok · ${n("source-missing")} French source missing`,
    );
    for (const i of items) console.log(`  ${i.state.padEnd(8)} ${i.id}${i.type === "entry" ? `  ${i.fr} → ${i.en}` : ""}${i.diff ? `  (${i.diff})` : ""}`);
    if (n("source-missing")) {
      const by = {};
      for (const u of all.filter((x) => x.state === "source-missing")) by[u.type] = (by[u.type] ?? 0) + 1;
      console.log(`  French source missing: ${Object.entries(by).map(([k, v]) => `${v} ${k}`).join(", ")}${opts.all ? "" : " (--all lists them)"}`);
      if (opts.all) for (const u of all.filter((x) => x.state === "source-missing")) console.log(`    ${u.id}`);
    }
    const shown = todo.filter((u) => u.type !== "entry" && u.state === "missing").length;
    if (shown) console.log(`  ${shown} UI string${shown === 1 ? "" : "s"} or receipt${shown === 1 ? "" : "s"} missing in English: the English site shows the French until translated.`);
    if (n("adopt")) console.log("  adopt = French and English both written, never locked: `yarn i18n:lock --adopt` records them as in sync.");
  }
  if (fr !== work) fr.close();
  for (const t of previous.values()) t.close();
}

/**
 * The strict check: every French unit has its English, in sync (nothing stale, missing, orphan or to adopt). English
 * still waiting for its French (source-missing) is reported, not failed: that is French to write, not translation.
 */
async function check(opts) {
  const rev = resolveRev(opts.rev);
  const fr = rev ? new Tree(rev) : work;
  const lock = readLock();
  const all = (await units(fr)).map((u) => ({ ...u, state: stateOf(u, lock) })).filter((u) => u.state);
  if (fr !== work) fr.close();
  const at = rev ? ` @ ${rev.slice(0, 7)}` : "";
  const bad = all.filter((u) => TODO.includes(u.state));
  const noFrench = all.filter((u) => u.state === "source-missing").length;
  const note = noFrench ? ` (${noFrench} English unit${noFrench === 1 ? "" : "s"} still without French: not a translation issue)` : "";
  if (!bad.length) {
    console.log(`i18n check${at}: English complete and in sync${note}`);
    return;
  }
  console.error(`i18n check${at}: ${bad.length} unit${bad.length === 1 ? "" : "s"} behind their French${note}; \`yarn i18n:status\` says what to do`);
  for (const u of bad) console.error(`  ${u.state.padEnd(8)} ${u.id}`);
  process.exitCode = 1;
}

async function lockCmd(opts) {
  const rev = resolveRev(opts.rev);
  const fr = rev ? new Tree(rev) : work;
  const lock = readLock();
  const all = new Map((await units(fr)).map((u) => [u.id, u]));
  const ids = opts.adopt ? [...all.values()].filter((u) => stateOf(u, lock) === "adopt").map((u) => u.id) : opts._;
  if (!ids.length && !opts.adopt) throw new Error("lock: name the units (ids from `yarn i18n:status`), or --adopt");
  const done = [];
  for (const id of ids) {
    const u = all.get(id);
    if (!u) {
      if (lock[id]) { delete lock[id]; done.push(`${id} (forgotten)`); continue; }
      throw new Error(`lock: unknown unit ${id}`);
    }
    const hasFr = u.fr !== undefined && u.fr !== null;
    const hasEn = u.en !== undefined && u.en !== null;
    if (!hasFr) {
      if (hasEn) throw new Error(`lock: ${id} has no French source${lock[id] ? " (orphan: delete its English first)" : ""}`);
      delete lock[id];
      done.push(`${id} (forgotten)`);
      continue;
    }
    if (!hasEn) throw new Error(`lock: ${id} has no English yet (${u.enPath})`);
    lock[id] = rev ? { fr: hashOf(u), at: rev } : { fr: hashOf(u) };
    done.push(id);
  }
  // Units that no longer exist in either language leave the lock; a unit with two lines keeps the one that holds.
  for (const id of Object.keys(lock)) {
    const u = all.get(id);
    if (!u || ((u.fr === undefined || u.fr === null) && (u.en === undefined || u.en === null))) delete lock[id];
    else if (Array.isArray(lock[id])) lock[id] = lockOf(lock, u);
  }
  writeLock(lock);
  console.log(`i18n lock: ${done.length} unit${done.length === 1 ? "" : "s"} recorded${rev ? ` against ${rev.slice(0, 7)}` : ""}`);
  if (fr !== work) fr.close();
}

/** English files and the lock: the only paths a translation commit may carry. */
const ENGLISH = /^src\/(i18n\/(en\.ts|lock\.jsonl|glossary\.md)|content\/(cases|articles)\/[^/]+\/en\.mdx|content\/receipts\/[^/]+\/en\.ts)$/;

function commit(opts) {
  const what = opts._.join(" ").trim();
  if (!what) throw new Error('commit: say what was translated, e.g. yarn i18n:commit "cases/jarvis, 3 receipts"');
  const branch = git(["symbolic-ref", "--short", "-q", "HEAD"]).toString().trim();
  const expected = process.env.TISSEYRE_TRANSLATE_BRANCH;
  if (expected && branch !== expected) throw new Error(`commit: on ${branch}, the translation belongs to ${expected}: not committed`);
  const changed = git(["status", "--porcelain", "-z", "--untracked-files=all", "--no-renames"])
    .toString()
    .split("\0")
    .filter(Boolean)
    .map((l) => l.slice(3))
    .filter((p) => ENGLISH.test(p) || bookEnglish.test(p));
  if (!changed.length) {
    console.log("i18n commit: no English change to commit");
    return;
  }
  git(["add", "--all", "--", ...changed]);
  // --only: whatever else is staged (French being written, say) stays out of this commit.
  // The book's histories alone (regenerated after its translation) are not a translation.
  const message = changed.every((p) => bookHistory.test(p)) ? "chore(book): history" : `i18n: translate ${what}`;
  git(["commit", "--only", "-q", "-m", message, "--", ...changed]);
  console.log(`i18n commit: ${git(["rev-parse", "--short", "HEAD"]).toString().trim()} on ${branch}, ${changed.length} file${changed.length === 1 ? "" : "s"}`);
}

const [cmd, ...rest] = process.argv.slice(2);
const opts = parse(rest);
try {
  if (cmd === "status") await status(opts);
  else if (cmd === "check") await check(opts);
  else if (cmd === "lock") await lockCmd(opts);
  else if (cmd === "commit") commit(opts);
  else {
    console.error("usage: i18n.mjs status [--rev R] [--json] [--text] [--all] [--count] | check [--rev R] | lock [--rev R] (<id>… | --adopt) | commit \"<what>\"");
    process.exit(2);
  }
} catch (e) {
  console.error(e.message);
  // status always exits 0: a broken source is reported, never blocks a hook.
  process.exit(cmd === "status" ? 0 : 1);
}
