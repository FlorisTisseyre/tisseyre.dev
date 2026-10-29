import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { receiptCleared } from "./clearance";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const fontDir = join(process.cwd(), "src/lib/og");

async function fonts() {
  const [serif, serifItalic, mono] = await Promise.all([
    readFile(join(fontDir, "newsreader-latin-500-normal.woff")),
    readFile(join(fontDir, "newsreader-latin-400-italic.woff")),
    readFile(join(fontDir, "ibm-plex-mono-latin-500-normal.woff")),
  ]);
  return [
    { name: "Newsreader", data: serif, weight: 500 as const, style: "normal" as const },
    { name: "Newsreader", data: serifItalic, weight: 400 as const, style: "italic" as const },
    { name: "Plex Mono", data: mono, weight: 500 as const, style: "normal" as const },
  ];
}

const paper = "#f4f1ea";
const ink = "#16150f";
const muted = "#6b665a";
const accent = "#b83c17";

type OgInput = {
  kicker: string;
  title: string;
  italic?: string;
  lines?: { label: string; value: string }[];
  /** Strength stamped on the receipt; lines passed in are taken as declared. */
  stamp?: "measured" | "artifact" | "declared";
};

// The default receipt, minus what this build holds back (src/lib/clearance.ts).
const measured = [
  { label: "Commits on Jarvis", value: "801", proof: "jarvis-commits" },
  { label: "Agent commits judged", value: "210", proof: "revue-judged" },
  { label: "Proofs on one feature", value: "81", proof: "proof-case" },
  { label: "Commits I read", value: "2", proof: "proof-case" },
];
const declared = [
  { label: "Years in software", value: "20" },
  { label: "Crafting lead", value: "OCTO" },
  { label: "Plant IT budget", value: "€16M" },
  { label: "Now", value: "Agents" },
];

function defaultReceipt() {
  return measured.every((l) => receiptCleared(l.proof))
    ? { lines: measured, stamp: "measured" as const }
    : { lines: declared, stamp: "declared" as const };
}

/** Shared social card: paper, a serif title, and a receipt on the right. */
export async function renderOg({ kicker, title, italic, lines, stamp }: OgInput) {
  const fallback = defaultReceipt();
  const receipt = lines ?? fallback.lines;
  const strength = stamp ?? (lines ? "declared" : fallback.stamp);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: paper,
          color: ink,
          padding: "64px 72px",
          fontFamily: "Newsreader",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, paddingRight: 48 }}>
          <div style={{ display: "flex", fontFamily: "Plex Mono", fontSize: 20, letterSpacing: 2, textTransform: "uppercase", color: muted }}>
            {kicker}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: title.length > 48 ? 64 : 84, lineHeight: 1.02, letterSpacing: -2.5, fontWeight: 500, fontStyle: "normal" }}>
              {title}
            </div>
            {italic && (
              <div style={{ display: "flex", fontSize: title.length > 48 ? 64 : 84, lineHeight: 1.02, letterSpacing: -2.5, fontStyle: "italic", fontWeight: 400, color: "#3a372e" }}>
                {italic}
              </div>
            )}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: "Plex Mono", fontSize: 20, color: muted }}>
            <div style={{ display: "flex", width: 12, height: 12, borderRadius: 6, background: accent }} />
            tisseyre.dev · Floris Tisseyre
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 330,
            background: "#fbfaf5",
            padding: "28px 26px",
            fontFamily: "Plex Mono",
            fontSize: 17,
            boxShadow: "0 24px 48px rgba(40,30,10,0.16)",
            border: "1px solid #e4dfd3",
            alignSelf: "center",
          }}
        >
          <div style={{ display: "flex", justifyContent: "center", letterSpacing: 4, fontSize: 16 }}>TISSEYRE.DEV</div>
          <div style={{ display: "flex", borderTop: "1px dashed #9c978b", margin: "16px 0" }} />
          {receipt.map((l) => (
            <div key={l.label} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0" }}>
              <span style={{ color: muted }}>{l.label}</span>
              <span>{l.value}</span>
            </div>
          ))}
          <div style={{ display: "flex", borderTop: "1px dashed #9c978b", margin: "16px 0" }} />
          <div style={{ display: "flex", alignSelf: "flex-start", border: `2px solid ${accent}`, color: accent, padding: "4px 12px", letterSpacing: 3, fontSize: 15, transform: "rotate(-5deg)" }}>
            {strength.toUpperCase()}
          </div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: await fonts() },
  );
}
