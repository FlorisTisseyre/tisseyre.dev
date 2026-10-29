/**
 * Word diff of a chapter, as the real atelier shows it: the "before" struck through, the "after" highlighted, each
 * change numbered in reading order (J / K go from one to the next). Paragraphs are compared first, then words inside
 * the paragraphs that moved, so a long chapter stays fast.
 */

export type Piece = { kind: "same"; text: string } | { kind: "del" | "add"; text: string; change: number };
type Op = { op: "=" | "-" | "+"; t: string };

/** Paragraphs of a Markdown body: trimmed, separated by exactly one blank line. */
export function normalize(body: string): string {
  return body
    .replace(/\r\n?/g, "\n")
    .split(/\n[^\S\n]*\n\s*/)
    .map((p) => p.trim())
    .filter(Boolean)
    .join("\n\n");
}
export const paragraphs = (body: string): string[] => {
  const n = normalize(body);
  return n ? n.split("\n\n") : [];
};

/** Myers' O(ND) shortest edit script, common prefix and suffix trimmed first. */
export function diffSeq(a: string[], b: string[]): Op[] {
  let start = 0;
  while (start < a.length && start < b.length && a[start] === b[start]) start++;
  let endA = a.length;
  let endB = b.length;
  while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {
    endA--;
    endB--;
  }
  const head = a.slice(0, start).map((t): Op => ({ op: "=", t }));
  const tail = a.slice(endA).map((t): Op => ({ op: "=", t }));
  return [...head, ...myers(a.slice(start, endA), b.slice(start, endB)), ...tail];
}

function myers(a: string[], b: string[]): Op[] {
  const n = a.length;
  const m = b.length;
  if (!n) return b.map((t) => ({ op: "+", t }));
  if (!m) return a.map((t) => ({ op: "-", t }));
  const max = n + m;
  const off = max;
  const v = new Int32Array(2 * max + 2);
  const trace: Int32Array[] = [];
  for (let d = 0; d <= max; d++) {
    trace.push(v.slice());
    for (let k = -d; k <= d; k += 2) {
      let x = k === -d || (k !== d && v[off + k - 1] < v[off + k + 1]) ? v[off + k + 1] : v[off + k - 1] + 1;
      let y = x - k;
      while (x < n && y < m && a[x] === b[y]) {
        x++;
        y++;
      }
      v[off + k] = x;
      if (x >= n && y >= m) return backtrack(trace, a, b, off);
    }
  }
  return [];
}

function backtrack(trace: Int32Array[], a: string[], b: string[], off: number): Op[] {
  const out: Op[] = [];
  let x = a.length;
  let y = b.length;
  for (let d = trace.length - 1; d >= 0; d--) {
    const v = trace[d];
    const k = x - y;
    const prevK = k === -d || (k !== d && v[off + k - 1] < v[off + k + 1]) ? k + 1 : k - 1;
    const prevX = v[off + prevK];
    const prevY = prevX - prevK;
    while (x > prevX && y > prevY) {
      out.push({ op: "=", t: a[x - 1] });
      x--;
      y--;
    }
    if (d > 0) {
      if (x === prevX) out.push({ op: "+", t: b[y - 1] });
      else out.push({ op: "-", t: a[x - 1] });
    }
    x = prevX;
    y = prevY;
  }
  return out.reverse();
}

const TOKEN = /\n\n|[^\S\n]+|\n|[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*|\*\*|[^]/gu;
const tokens = (s: string) => s.match(TOKEN) ?? [];
const LIMIT = 6000;

function tokenDiff(dels: string[], adds: string[]): Op[] {
  const a = dels.join("\n\n");
  const b = adds.join("\n\n");
  if (!a) return b ? [{ op: "+", t: b }] : [];
  if (!b) return [{ op: "-", t: a }];
  const ta = tokens(a);
  const tb = tokens(b);
  if (ta.length + tb.length <= LIMIT) return diffSeq(ta, tb);
  // A rewrite too large to diff word by word: paragraph against paragraph, or whole blocks.
  if (dels.length === adds.length && dels.length > 1)
    return dels.flatMap((d, i) => [...(i ? [{ op: "=" as const, t: "\n\n" }] : []), ...tokenDiff([d], [adds[i]])]);
  return [
    { op: "-", t: a },
    { op: "+", t: b },
  ];
}

type Run = { same: string } | { del: string; add: string };
const isSame = (r: Run): r is { same: string } => "same" in r;
/** A Markdown comment (scene marker) changes nothing the reader sees. */
const visible = (s: string) => s.replace(/<!--[\s\S]*?-->/g, "").trim() !== "";

/** Ops → numbered pieces. Short equalities between two changes are absorbed, so a rewrite reads as one change. */
function toPieces(ops: Op[], first = 0): { pieces: Piece[]; changes: number } {
  const runs: Run[] = [];
  for (const o of ops) {
    const last = runs.at(-1);
    if (o.op === "=") {
      if (last && isSame(last)) last.same += o.t;
      else runs.push({ same: o.t });
    } else {
      const target = last && !isSame(last) ? last : (runs.push({ del: "", add: "" }), runs.at(-1) as { del: string; add: string });
      if (o.op === "-") target.del += o.t;
      else target.add += o.t;
    }
  }
  // Absorb: change · (whitespace or ≤ 3 chars) · change → one change.
  for (let i = 1; i < runs.length - 1; i++) {
    const r = runs[i];
    const prev = runs[i - 1];
    const next = runs[i + 1];
    if (!isSame(r) || isSame(prev) || isSame(next)) continue;
    const s = r.same;
    if (s.includes("\n\n") || !(s.trim() === "" || (s.length <= 3 && !s.includes("\n")))) continue;
    prev.del += s + next.del;
    prev.add += s + next.add;
    runs.splice(i, 2);
    i--;
  }
  const pieces: Piece[] = [];
  let change = first;
  for (const r of runs) {
    if (isSame(r)) {
      pieces.push({ kind: "same", text: r.same });
      continue;
    }
    if (!visible(r.del) && !visible(r.add)) {
      if (r.add) pieces.push({ kind: "same", text: r.add });
      continue;
    }
    if (r.del) pieces.push({ kind: "del", text: r.del, change });
    if (r.add) pieces.push({ kind: "add", text: r.add, change });
    change++;
  }
  return { pieces, changes: change - first };
}

/** The whole chapter, before → after, as pieces with numbered changes. */
export function diffText(before: string, after: string): { pieces: Piece[]; changes: number } {
  const ops = diffSeq(paragraphs(before), paragraphs(after));
  const raw: Op[] = [];
  let i = 0;
  while (i < ops.length) {
    if (raw.length) raw.push({ op: "=", t: "\n\n" });
    if (ops[i].op === "=") {
      raw.push(ops[i]);
      i++;
      continue;
    }
    const dels: string[] = [];
    const adds: string[] = [];
    while (i < ops.length && ops[i].op !== "=") {
      (ops[i].op === "-" ? dels : adds).push(ops[i].t);
      i++;
    }
    raw.push(...tokenDiff(dels, adds));
  }
  return toPieces(raw);
}

/** A title, before → after (no paragraphs). */
export function diffLine(before: string, after: string, first = 0): { pieces: Piece[]; changes: number } {
  if (before === after) return { pieces: [{ kind: "same", text: after }], changes: 0 };
  return toPieces(diffSeq(tokens(before), tokens(after)), first);
}

export type Placed = { id: string; n: number };

/**
 * The chapter with the agent's pending proposals shown in place: each proposal is one change (numbered by its rank in
 * the chapter). A proposal whose "before" can't be found any more (the text moved on) is returned in `stale`.
 */
export function proposalPieces(body: string, proposals: { id: string; before: string; after: string }[]): { pieces: Piece[]; placed: Placed[]; stale: string[] } {
  const located = proposals
    .map((p) => ({ p, at: p.before ? body.indexOf(p.before) : -1 }))
    .sort((x, y) => x.at - y.at);
  const stale: string[] = [];
  const placed: Placed[] = [];
  const pieces: Piece[] = [];
  let cursor = 0;
  for (const { p, at } of located) {
    if (at < 0 || at < cursor) {
      stale.push(p.id);
      continue;
    }
    if (at > cursor) pieces.push({ kind: "same", text: body.slice(cursor, at) });
    const n = placed.length;
    const d = diffText(p.before, p.after);
    for (const piece of d.pieces) pieces.push(piece.kind === "same" ? piece : { ...piece, change: n });
    placed.push({ id: p.id, n });
    cursor = at + p.before.length;
  }
  if (cursor < body.length) pieces.push({ kind: "same", text: body.slice(cursor) });
  return { pieces, placed, stale };
}

export function applyProposal(body: string, before: string, after: string): string | null {
  const at = body.indexOf(before);
  if (at < 0) return null;
  return body.slice(0, at) + after + body.slice(at + before.length);
}

function findSeq(arr: string[], seq: string[], near: number): number {
  let best = -1;
  for (let i = 0; i + seq.length <= arr.length; i++) {
    if (seq.every((s, j) => arr[i + j] === s) && (best < 0 || Math.abs(i - near) < Math.abs(best - near))) best = i;
  }
  return best;
}

/**
 * Undo one version on the current text, like `git revert`: each paragraph it changed goes back to what it was, if it
 * is still there as the version left it. Otherwise `null`: a more recent change touched the same passage (conflict).
 */
export function revertBody(current: string, before: string, after: string): string | null {
  if (normalize(current) === normalize(after)) return normalize(before);
  const A = paragraphs(after);
  const out = paragraphs(current);
  const ops = diffSeq(paragraphs(before), A);
  const hunks: { at: number; after: string[]; before: string[] }[] = [];
  let ai = 0;
  let i = 0;
  while (i < ops.length) {
    if (ops[i].op === "=") {
      ai++;
      i++;
      continue;
    }
    const h = { at: ai, after: [] as string[], before: [] as string[] };
    while (i < ops.length && ops[i].op !== "=") {
      if (ops[i].op === "+") {
        h.after.push(ops[i].t);
        ai++;
      } else h.before.push(ops[i].t);
      i++;
    }
    hunks.push(h);
  }
  for (const h of hunks.reverse()) {
    let at: number;
    if (h.after.length) at = findSeq(out, h.after, h.at);
    else if (h.at === 0) at = 0;
    else {
      const p = findSeq(out, [A[h.at - 1]], h.at - 1);
      at = p < 0 ? -1 : p + 1;
    }
    if (at < 0) return null;
    out.splice(at, h.after.length, ...h.before);
  }
  return out.join("\n\n");
}
