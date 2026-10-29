// Snapshot of jarvis boards/cerveau/board.js @ 39e5c46 (comments removed, UI in French, as in Jarvis), by src/demos/jarvis/_snapshot/snapshot.mjs: do not edit.
/* eslint-disable */
import { source, actionButton, h, morph } from '../kit/kit.js'
import { roster, flat } from './roster.js'
import { service, living, mark, asks, hollow } from './marks.js'
import { icon, ICON_CSS, SIGNS, QM, UNIT } from './icon.js'
import { PAL } from './palette.js'
import { isEvening, eveningLabel } from './evening.js'
import { kindOf, VERB } from './turn.js'
import { CSS as PILOT_CSS, askBlock, agentThread, reloadThread, md, composeBox, nameEdit, permBlock, cmuxButton, keepFocus, hide as hidePilot, bridgeView, bridgeTurns, bridgePending, bridgeCompose } from './pilot.js'

const T = {
  lerp: 0.09,
  forceIters: 3,
  repulse: 2600, spring: 0.02, springLen: 70, gravity: 0.012, damping: 0.82,
  pulseMs: 1600,
  beatSlowMs: 3600, beatFastMs: 1300,
  cometMs: 1400,
  callMs: 900,
  msgMs: 2600,
  useFadeMs: 30 * 60e3,
  rippleMs: 1800,
  labelZoom: 1.5,
  capsAlpha: 0.22,
  selGrow: 1.5,
  linkW: 1.1, linkA: 0.32,
  linkLit: 1.8,
  capsLitA: 0.38,
  agentRing: 0.73,
}
const SPACE_COLOR = { ...PAL.dark.space }
const STATE_COLOR = { ...PAL.dark.state }
let P = PAL.dark
function pageTheme() {
  const t = document.documentElement.dataset.theme
  return t === 'light' || t === 'dark' ? t : matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}
function syncPalette() {
  const next = PAL[pageTheme()]
  if (next === P) return
  P = next; Object.assign(SPACE_COLOR, P.space); Object.assign(STATE_COLOR, P.state)
}
syncPalette()
const KIND_LABEL = { core: 'noyau', organ: 'service', worker: 'agent système', board: 'board', space: 'espace', subject: 'sujet', agent: 'agent', rule: 'déclencheur', mod: 'mod', skill: 'skill', tool: 'outil' }
const kindLabel = (n) => (n.id === 'organ:memoire' ? 'mémoire' : KIND_LABEL[n.kind])
const STATE_LABEL = { running: 'tourne', waiting: "t'attend", review: 'à revoir', done: 'à toi', idle: 'au repos', down: 'arrêté' }
const JARVIS = ['core', 'organ', 'worker', 'board']
const CAPS = ['mod', 'skill', 'tool', 'rule']
const HANDS = ['mod', 'skill', 'tool', 'rule']
const SYS_HANDS = ['mod', 'skill', 'tool']
const color = (n) => (JARVIS.includes(n.kind) || SYS_HANDS.includes(n.kind) ? P.amber : SPACE_COLOR[n.space] ?? SPACE_COLOR.ailleurs)

const waitsOn = (n) => n.state === 'waiting' || !!n.waits

document.head.append(h('style', {}, `
  #board { --cv-bg: #07090d; --cv-line: #161a22; --cv-amber: #f5a524; --cv-ink: #c5ccd4; --cv-ink2: #aab2bc; --cv-soft: #8b949e; --cv-mute: #6b7380; --cv-faint: #3d444d; --cv-hover: #111722; --cv-edge: #21262d; --cv-field: #0d1117; --cv-card: #0b0f15; --cv-ok: #3ddc97; --cv-ko: #ff5d5d; --cv-peer: #c4b5fd; --cv-new: #2a2010; --cv-live: #5ee1f0; --cv-blue: #5b8cff; --cv-on-amber: #07090d; --cv-amber-bg: rgba(245, 165, 36, .07); --cv-mono: ui-monospace, "SF Mono", SFMono-Regular, Menlo, monospace; }
  :root[data-theme="light"] #board { --cv-bg: #f6f4ef; --cv-line: #e3dfd6; --cv-amber: #b86e00; --cv-ink: #1d2128; --cv-ink2: #3b424c; --cv-soft: #5d6470; --cv-mute: #7a808a; --cv-faint: #a8adb5; --cv-hover: #ece8df; --cv-edge: #d8d3c8; --cv-field: #ffffff; --cv-card: #ffffff; --cv-ok: #0f9a62; --cv-ko: #d93636; --cv-peer: #7c5ad6; --cv-new: #fbe6bf; --cv-live: #0e8fa0; --cv-blue: #3b6fe0; --cv-on-amber: #ffffff; --cv-amber-bg: rgba(184, 110, 0, .08); }
  @media (prefers-color-scheme: light) { :root:not([data-theme]) #board { --cv-bg: #f6f4ef; --cv-line: #e3dfd6; --cv-amber: #b86e00; --cv-ink: #1d2128; --cv-ink2: #3b424c; --cv-soft: #5d6470; --cv-mute: #7a808a; --cv-faint: #a8adb5; --cv-hover: #ece8df; --cv-edge: #d8d3c8; --cv-field: #ffffff; --cv-card: #ffffff; --cv-ok: #0f9a62; --cv-ko: #d93636; --cv-peer: #7c5ad6; --cv-new: #fbe6bf; --cv-live: #0e8fa0; --cv-blue: #3b6fe0; --cv-on-amber: #ffffff; --cv-amber-bg: rgba(184, 110, 0, .08); } }
  #board { padding: 0; gap: 0; height: 100vh; display: flex; flex-direction: column; background: var(--cv-bg); }
  #board > .k-top { padding: 10px 18px; border-bottom: 1px solid var(--cv-line); margin: 0; }
  #board > .k-top h1 { font: 600 13px/1 ui-monospace, "SF Mono", Menlo, monospace; letter-spacing: .28em; text-transform: uppercase; color: var(--cv-amber); }
  :root { --board-pill-right: calc(420px + 20px); --board-pill-bottom: 40px; }
  :root:has(#board.zoomed) { --board-pill-right: calc(100vw - 172px + 8px); --board-pill-max: 156px; }
  @media (max-width: 1100px) { :root { --board-pill-right: 20px; } }
  .cv { flex: 1; min-height: 0; display: grid; grid-template-columns: var(--cl, 270px) minmax(0, 1fr) var(--cr, 420px); color: var(--cv-ink2);
        font: 12px/1.5 ui-monospace, "SF Mono", Menlo, monospace; transition: grid-template-columns .45s cubic-bezier(.65,0,.35,1); }
  .cv-side { border-right: 1px solid var(--cv-line); padding: 16px; overflow: auto; display: flex; flex-direction: column; gap: 18px; }
  .cv-side.r { border-right: 0; border-left: 1px solid var(--cv-line); }
  .cv h2 { margin: 0 0 8px; font: 600 10px/1 inherit; letter-spacing: .22em; text-transform: uppercase; color: var(--cv-mute); display: flex; justify-content: space-between; }
  .cv h2 b { color: var(--cv-ink2); font-weight: 600; }
  .cv-item { display: grid; grid-template-columns: 12px 1fr auto; gap: 8px; align-items: baseline; padding: 6px 8px; margin: 0 -8px; border-radius: 6px; cursor: pointer; }
  .cv-item:hover, .cv-item.sel { background: var(--cv-hover); }
  .cv-dot { width: 8px; height: 8px; border-radius: 50%; align-self: center; }
  .cv-item .t { color: var(--cv-ink); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .cv-item .s { color: var(--cv-mute); font-size: 11px; grid-column: 2 / 4; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .cv-item .a { color: var(--cv-mute); font-size: 11px; }
  ${ICON_CSS}
  .cv-item.ag { grid-template-columns: 28px 1fr auto; padding: 6px 8px; align-items: center; }
  .cv-item.ag .t { font-size: 13px; }
  [data-board-id="roster"] h2 b { white-space: nowrap; letter-spacing: 0; text-transform: none; font-weight: 500; font-size: 11px; }
  .cv-spc { margin: 14px 0 2px; font: 600 11px/1 inherit; letter-spacing: .18em; text-transform: uppercase; }
  .cv-grp { margin: 8px 0 0 2px; font-size: 10.5px; letter-spacing: .06em; color: var(--cv-mute); }
  .cv-card { position: relative; }
  .cv-card .k { display: flex; align-items: center; gap: 8px; }
  .cv-card > .cv-zoom { position: absolute; top: 10px; right: 10px; width: 28px; height: 28px; font-size: 15px; }
  .cv.zoomed .cv-side.r:not(.has-board) { padding: 16px 20px; }
  /* an agent's card fills the column, never taller: the last message scrolls, the question / reply stays in view */
  .cv-side.r.agent:not(.has-board) { overflow: hidden; }
  .cv-side.r.agent > .cv-col { flex: 1; min-height: 0; }
  .cv-acard { flex: 1; min-height: 0; display: flex; flex-direction: column; box-sizing: border-box; }
  .cv-acard > .cv-agent { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 10px; }
  .cv-agent > .main { flex: 1; min-height: 0; display: flex; flex-direction: column; }
  .cv-agent .cv-main { flex: 1; min-height: 0; display: flex; flex-direction: column; }
  .cv-agent .cv-last { flex: 0 1 auto; min-height: 60px; overflow: auto; padding-right: 6px; overscroll-behavior: contain; }
  .cv-agent .cv-front { flex: none; max-height: 55%; overflow: auto; margin-top: 12px; overscroll-behavior: contain; }
  .cv-agent > .side { flex: none; max-height: 30%; overflow: auto; }
  .cv-gist { flex: 0 1 auto; min-height: 0; overflow: auto; overscroll-behavior: contain; }
  .cv-head .cv-md { font-size: 15px; line-height: 1.5; }
  .cv-tail { margin-top: 12px; padding: 10px 12px; border-radius: 10px; border: 1px solid var(--cv-edge); }
  .cv-tail.ask { border-color: color-mix(in srgb, var(--cv-amber) 45%, transparent); background: linear-gradient(180deg, color-mix(in srgb, var(--cv-amber) 10%, var(--cv-card)), var(--cv-card)); }
  .cv-now { display: flex; gap: 10px; align-items: baseline; color: var(--cv-ink); font: 14px/1.5 -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif; margin-top: 4px; }
  .cv-now > i { flex: none; width: 8px; height: 8px; border-radius: 50%; animation: cvb 1.6s infinite; transform: translateY(-1px); }
  .cv-now small { display: block; color: var(--cv-mute); font-size: 11px; }
  .cv-more { align-self: flex-start; margin-top: 10px; padding: 0; border: 0; background: none; color: var(--cv-mute); font: 11.5px -apple-system, BlinkMacSystemFont, sans-serif; cursor: pointer; }
  .cv-more:hover { color: var(--cv-amber); }
  .cv.zoomed .cv-agent { grid-template-rows: minmax(0, 1fr); align-items: stretch; }
  .cv.zoomed .cv-agent > .side { max-height: none; }
  .cv.zoomed .cv-side.r:not(.has-board) .cv-card { width: 100%; box-sizing: border-box; padding: 18px 22px; font-size: 13px; }
  .cv.zoomed .cv-side.r:not(.has-board) .cv-name { font-size: 24px; }
  .cv.zoomed .cv-agent { display: grid; grid-template-columns: minmax(0, 1fr) 240px; gap: 24px; }
  .cv.zoomed .cv-agent > .side > .cv-fold:first-child { margin-top: 0; border-top: 0; padding-top: 0; }
  .cv.zoomed .cv-md { font-size: 13.5px; }
  .cv-brief { margin: 10px 0 12px; }
  .cv-brief h2 { justify-content: flex-start; gap: 8px; margin-bottom: 6px; }
  .cv-brief ol { margin: 0; padding-left: 18px; color: var(--cv-ink); }
  .cv-brief li { margin-bottom: 4px; }
  .cv-brief li:first-child { color: var(--cv-amber); }
  .cv-old { font-weight: 400; letter-spacing: .05em; text-transform: none; color: var(--cv-soft); border: 1px solid var(--cv-edge); border-radius: 999px; padding: 1px 7px; }
  .cv-chg { margin-top: 8px; color: var(--cv-mute); font-size: 11px; }
  .cv-chg div { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .cv-chg b { color: var(--cv-soft); font-weight: 600; }
  .cv-empty { color: var(--cv-faint); }
  /* the evening light: an amber moon from 18h30 (and all weekend), the agents still open; a click lists them */
  .cv-eve { margin: 0 -8px 10px; padding: 6px 8px; border-radius: 8px; background: color-mix(in srgb, var(--cv-amber) 9%, transparent); }
  .cv-eve-h { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--cv-soft); }
  .cv-eve-h.click { cursor: pointer; }
  .cv-eve-h b { color: var(--cv-amber); font: 600 11px/1 inherit; letter-spacing: .18em; text-transform: uppercase; }
  .cv-moon { flex: none; overflow: visible; filter: drop-shadow(0 0 3px var(--cv-amber)); }
  .cv-moon path { fill: var(--cv-amber); }
  .cv-eve-l { margin-top: 4px; }
  .cv-burn { cursor: pointer; border-radius: 8px; margin: 0 -8px; padding: 6px 8px; }
  .cv-burn:hover { background: var(--cv-hover); }
  .cv-minis { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-top: 6px; }
  .cv-mini { min-width: 0; }
  .cv-mini-h { display: flex; justify-content: space-between; gap: 4px; font-size: 11px; color: var(--cv-soft); margin-bottom: 4px; white-space: nowrap; }
  .cv-mini-h span { overflow: hidden; text-overflow: ellipsis; }
  .cv-mini-h b { color: var(--cv-ink); font-weight: 600; }
  .cv-gauge { position: relative; display: block; height: 6px; border-radius: 3px; background: var(--cv-edge); overflow: hidden; }
  .cv-gauge i { position: absolute; inset: 0 auto 0 0; border-radius: 3px; background: var(--cv-ok); }
  .cv-gauge b { position: absolute; top: 0; bottom: 0; width: 2px; background: var(--cv-ink2); }
  .cv-gauge i.hot { background: var(--cv-amber); } .cv-gauge i.ko { background: var(--cv-ko); }
  .cv-mini-h b.hot, .cv-bhead b.hot, .cv-bverd.hot { color: var(--cv-amber); } .cv-mini-h b.ko, .cv-bhead b.ko, .cv-bverd.ko { color: var(--cv-ko); }
  .cv-burnp { position: fixed; inset: 0; z-index: 50; background: rgba(0,0,0,.55); display: flex; align-items: center; justify-content: center; padding: 16px; }
  .cv-burnp[hidden] { display: none; }
  .cv-bbox.cv-help { width: min(780px, 100%); font: 13.5px/1.55 -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif; color: var(--cv-ink2); }
  .cv-help p { margin: 0; }
  .cv-hgrid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 22px; }
  .cv-hrow { display: flex; gap: 12px; align-items: center; }
  .cv-hrow b { display: block; color: var(--cv-ink); } .cv-hrow span { color: var(--cv-soft); font-size: 12.5px; }
  .cv-hchips { display: flex; flex-wrap: wrap; gap: 6px; }
  .cv-hchips .cv-chip { cursor: default; color: var(--cv-ink2); }
  @media (max-width: 700px) { .cv-hgrid { grid-template-columns: 1fr; } }
  .cv-bbox { background: var(--cv-bg); border: 1px solid var(--cv-edge); border-radius: 12px; padding: 18px 22px; width: min(1220px, 100%); max-height: 100%; overflow: auto; display: flex; flex-direction: column; gap: 14px; }
  .cv-btop { display: flex; justify-content: space-between; align-items: center; }
  .cv-btop h2 { margin: 0; display: flex; gap: 12px; align-items: baseline; }
  .cv-bclose { background: none; border: 1px solid var(--cv-edge); color: var(--cv-soft); border-radius: 6px; width: 28px; height: 28px; font-size: 16px; cursor: pointer; }
  .cv-bbox h3 { margin: 0 0 6px; color: var(--cv-ink); font-size: 13px; }
  .cv-bgrid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  @media (max-width: 800px) { .cv-bgrid { grid-template-columns: 1fr; } }
  .cv-bcard { background: var(--cv-card); border: 1px solid var(--cv-line); border-radius: 10px; padding: 10px 12px; }
  .cv-bhead { display: flex; justify-content: space-between; color: var(--cv-soft); font-size: 12px; }
  .cv-bhead b { color: var(--cv-ink); font: 600 18px/1 ui-monospace, "SF Mono", Menlo, monospace; }
  .cv-bverd { color: var(--cv-mute); font-size: 11px; margin: 2px 0 6px; }
  .cv-bverd.ok { color: var(--cv-soft); }
  .cv-bfoot { color: var(--cv-mute); font-size: 11px; margin-top: 6px; }
  .cv-chart { width: 100%; height: auto; display: block; font: 10px ui-monospace, "SF Mono", Menlo, monospace; }
  .cv-chart .grid { stroke: var(--cv-line); }
  .cv-chart .ax { fill: var(--cv-mute); } .cv-chart .ax.lim { fill: var(--cv-soft); }
  .cv-chart .pace { fill: none; stroke: var(--cv-faint); stroke-width: 1.5; stroke-dasharray: 2 4; }
  .cv-chart .limit { stroke: var(--cv-soft); stroke-width: 1; stroke-dasharray: 6 4; }
  .cv-chart .line { fill: none; stroke: var(--cv-ok); stroke-width: 2; stroke-linejoin: round; }
  .cv-chart .area { fill: var(--cv-ok); opacity: .12; }
  .cv-chart .proj { stroke: var(--cv-ok); stroke-width: 2; stroke-dasharray: 5 4; }
  .cv-chart .gap { stroke: var(--cv-ok); stroke-width: 1.5; stroke-dasharray: 2 4; opacity: .7; }
  .cv-chart .dot { fill: var(--cv-ok); stroke: var(--cv-card); stroke-width: 2; }
  .cv-chart .hot.line, .cv-chart .hot.proj, .cv-chart .hot.gap { stroke: var(--cv-amber); } .cv-chart .hot.area, .cv-chart .hot.dot { fill: var(--cv-amber); }
  .cv-chart .ko.line, .cv-chart .ko.proj, .cv-chart .ko.gap { stroke: var(--cv-ko); } .cv-chart .ko.area, .cv-chart .ko.dot { fill: var(--cv-ko); }
  .cv-chart .now { stroke: var(--cv-faint); }
  .cv-chart .cross { stroke: var(--cv-soft); stroke-width: 1; }
  .cv-chart .tip { fill: var(--cv-ink); font-size: 11px; }
  .cv-col { display: flex; flex-direction: column; gap: 18px; }
  .cv-find { position: sticky; top: -16px; margin: -16px -16px 0; padding: 12px 16px; background: var(--cv-bg); z-index: 2; border-bottom: 1px solid var(--cv-line); }
  .cv-search { width: 100%; box-sizing: border-box; background: var(--cv-field); border: 1px solid var(--cv-edge); border-radius: 6px; color: var(--cv-ink); padding: 7px 10px; font: 12px ui-monospace, "SF Mono", Menlo, monospace; outline: none; }
  .cv-search:focus { border-color: var(--cv-amber); }
  .cv-found:not(:empty) { margin-top: 8px; }
  .cv-found .cv-item.on { background: var(--cv-line); }
  .cv-big { font: 600 44px/1 ui-monospace, "SF Mono", Menlo, monospace; color: var(--cv-ink); letter-spacing: -.02em; }
  .cv-big small { font-size: 12px; color: var(--cv-mute); letter-spacing: .1em; margin-left: 8px; }
  .cv-center { position: relative; min-width: 0; min-height: 0; }
  .cv-center canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: grab; }
  .cv-bar { position: absolute; left: 16px; right: 16px; top: 12px; display: flex; gap: 6px; align-items: center; flex-wrap: wrap; pointer-events: none; }
  .cv-bar > * { pointer-events: auto; }
  .cv-tab, .cv-chip { background: transparent; border: 1px solid var(--cv-edge); color: var(--cv-soft); font: inherit; font-size: 11px; padding: 4px 10px; border-radius: 999px; cursor: pointer; }
  .cv-tab.on { color: var(--cv-bg); background: var(--cv-amber); border-color: var(--cv-amber); }
  .cv-chip.off { opacity: .35; }
  .cv-chip i { display: inline-block; width: 7px; height: 7px; border-radius: 50%; margin-right: 6px; }
  .cv-sep { flex: 1; }
  .cv-live { color: var(--cv-mute); font-size: 11px; display: flex; gap: 6px; align-items: center; }
  .cv-live i { width: 7px; height: 7px; border-radius: 50%; background: var(--cv-ok); box-shadow: 0 0 8px var(--cv-ok); animation: cvb 2s infinite; }
  .cv-live.down i { background: var(--cv-ko); box-shadow: 0 0 8px var(--cv-ko); }
  @keyframes cvb { 50% { opacity: .35; } }
  .cv-foot { position: absolute; left: 16px; bottom: 12px; color: var(--cv-faint); font-size: 10px; letter-spacing: .12em; text-transform: uppercase; pointer-events: none; }
  .cv-card { border: 1px solid var(--cv-edge); border-radius: 10px; padding: 14px; background: var(--cv-card); }
  .cv-card .k { font-size: 10px; letter-spacing: .2em; text-transform: uppercase; }
  .cv-card .n { font-size: 16px; color: var(--cv-ink); margin: 4px 0 8px; word-break: break-word; }
.cv-card .tg { font-size: 13px; color: var(--cv-ink); opacity: .85; margin: -4px 0 8px; }
  .cv-talk { margin: 10px 0; } .cv-talk .k { color: var(--cv-peer); margin-bottom: 4px; }
  .cv-talk .msg { padding: 5px 0; border-top: 1px solid var(--cv-line); font-size: 12px; }
  .cv-talk .when { color: var(--cv-mute); } .cv-talk .cv-peer { color: var(--cv-peer); text-decoration: none; }
  .cv-talk .txt { color: var(--cv-ink2); margin-top: 2px; word-break: break-word; }
  .cv-organ h3 { margin: 12px 0 4px; font-size: 10px; letter-spacing: .12em; text-transform: uppercase; color: var(--cv-mute); font-weight: 600; }
  .cv-line { display: grid; grid-template-columns: 1fr auto; gap: 2px 8px; padding: 5px 0; border-top: 1px solid var(--cv-line); color: var(--cv-ink); text-decoration: none; font-size: 12px; }
  .cv-line .t { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .cv-line .a { color: var(--cv-mute); font-size: 11px; }
  .cv-line .s { grid-column: 1 / -1; color: var(--cv-soft); font-size: 11px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  a.cv-line:hover .t { color: var(--cv-amber); }
  .cv-organ .cv-search { margin-top: 10px; }
  .cv-card .note { color: var(--cv-soft); white-space: pre-wrap; max-height: 180px; overflow: auto; }
  .cv-card dl { display: grid; grid-template-columns: auto 1fr; gap: 2px 12px; margin: 10px 0 0; }
  .cv-card dt { color: var(--cv-mute); } .cv-card dd { margin: 0; color: var(--cv-ink2); overflow: hidden; text-overflow: ellipsis; }
  .cv-acts { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
  @keyframes cvin { from { background: var(--cv-new); } }
  @media (max-width: 1100px) { .cv { grid-template-columns: minmax(0, 1fr); } .cv-side { display: none; } }

  /* ---- board slot: the right column shows the picked node's board (?embed=1) ---- */
  .cv-side.r.has-board { padding: 16px 0 0; overflow: hidden; gap: 12px; }
  .cv-side.r.has-board .cv-find { margin: -16px 0 0; }
  .cv-side.r.has-board > .cv-col { display: none; }
  .cv-side.r:not(.has-board) > .cv-slot { display: none; }
  .cv-slot { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 10px; }
  .cv-slot-hd { display: flex; align-items: center; gap: 11px; padding: 0 16px; }
  .cv-slot-ico { width: 14px; height: 12px; border: 1.5px solid currentColor; border-top-width: 4px; border-radius: 3px; flex: none; box-sizing: border-box; }
  .cv-slot-tt { flex: 1; min-width: 0; }
  .cv-slot-tt small { display: block; font-size: 10px; letter-spacing: .22em; text-transform: uppercase; color: var(--cv-mute); }
  .cv-slot-tt b { display: block; margin-top: 5px; font: 600 15px/1.15 -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Arial, sans-serif; color: var(--cv-ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cv-slot-zoom { width: 32px; height: 32px; flex: none; border-radius: 9px; border: 1px solid var(--cv-edge); background: var(--cv-field); color: var(--cv-ink2); font-size: 17px; line-height: 1; cursor: pointer; }
  .cv-slot-zoom:hover { border-color: var(--cv-amber); color: var(--cv-amber); }
  .cv-slot-body { position: relative; flex: 1; min-height: 0; border-top: 1px solid var(--cv-line); }
  .cv-slot-body iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; background: var(--cv-bg); display: none; }
  .cv-slot-body iframe.on { display: block; }

  /* ---- zoom: the slot grows leftwards, the map folds into a live strip ---- */
  .cv > .cv-side:not(.r), .cv-bar, .cv-foot { transition: opacity .25s .32s; }
  .cv > .cv-side:not(.r) { overflow-x: hidden; } .cv > .cv-side:not(.r) > * { min-width: 236px; }
  .cv.zoomed > .cv-side:not(.r), .cv.zoomed .cv-bar, .cv.zoomed .cv-foot { opacity: 0; pointer-events: none; transition-duration: .12s; transition-delay: 0s; }
  .cv.zoomed .cv-bar { flex-wrap: nowrap; overflow: hidden; } .cv.zoomed .cv-bar > * { flex: none; white-space: nowrap; }
  .cv-side.r { transition: margin .45s cubic-bezier(.65,0,.35,1), border-radius .45s, box-shadow .45s; }
  .cv.zoomed .cv-side.r { margin: 6px 8px 8px 6px; border: 1px solid var(--cv-amber); border-radius: 14px; box-shadow: 0 24px 90px rgba(0,0,0,.55); }
  .cv.zoomed .cv-side.r .cv-find { display: none; }
  .cv.zoomed .cv-side.r.has-board { padding-top: 12px; }
  #board > .k-top { transition: margin-top .45s cubic-bezier(.65,0,.35,1), opacity .3s; }
  #board.zoomed > .k-top { opacity: 0; pointer-events: none; }
  .cv-back { position: absolute; left: 50%; top: 10px; transform: translateX(-50%); z-index: 3; white-space: nowrap; cursor: pointer;
             border: 1px solid var(--cv-amber); background: color-mix(in srgb, var(--cv-amber) 13%, transparent); color: var(--cv-amber); border-radius: 999px; padding: 6px 10px;
             font: 600 10.5px/1 ui-monospace, "SF Mono", Menlo, monospace; opacity: 0; pointer-events: none; transition: opacity .2s; }
  .cv-back:hover { background: var(--cv-amber); color: var(--cv-bg); }
  .cv-back small { font-weight: 400; opacity: .8; font-size: 10px; }
  .cv.zoomed .cv-back { opacity: 1; pointer-events: auto; transition-delay: .25s; }
  .cv-strip { position: absolute; left: 0; right: 0; top: 206px; bottom: 0; padding: 0 10px 14px; display: flex; flex-direction: column; gap: 2px; overflow: hidden;
              opacity: 0; pointer-events: none; transition: opacity .25s; cursor: zoom-out; }
  .cv.zoomed .cv-strip { opacity: 1; pointer-events: auto; transition-delay: .3s; }
  .cv.zoomed .cv-center canvas { cursor: zoom-out; }
  .cv-strip .run { color: var(--cv-mute); font-size: 10.5px; margin-bottom: 12px; text-align: center; }
  .cv-strip .run b { color: var(--cv-ok); font-size: 13px; }
  .cv-strip h2 { margin: 0 0 4px; padding: 0 4px; }
  .cv-strip .it { display: flex; gap: 9px; align-items: center; padding: 6px 4px; border-radius: 6px; cursor: pointer; color: var(--cv-ink); font-size: 11.5px; min-width: 0; }
  .cv-strip .it:hover, .cv-strip .it.sel { background: var(--cv-hover); }
  .cv-strip .it > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .cv-strip .it small { display: block; color: var(--cv-mute); font-size: 10px; }
`))

document.head.append(h('style', {}, PILOT_CSS))
const canvas = h('canvas')
const bar = h('div', { class: 'cv-bar' })
const left = h('aside', { class: 'cv-side' })

const right = h('div', { class: 'cv-col' })
const search = h('input', { class: 'cv-search', type: 'search', placeholder: 'Chercher un nœud…', 'data-board-id': 'search', autocomplete: 'off', spellcheck: 'false' })
const found = h('div', { class: 'cv-found' })

const slotTitle = h('div', { class: 'cv-slot-tt' }), slotIco = h('span', { class: 'cv-slot-ico' })
const slotZoom = h('button', { class: 'cv-slot-zoom', title: 'En grand (double-clic sur le nœud) · Échap pour revenir', 'data-board-id': 'zoom' }, '⤢')
const slotBody = h('div', { class: 'cv-slot-body' })
const slot = h('div', { class: 'cv-slot' }, h('div', { class: 'cv-slot-hd' }, slotIco, slotTitle, slotZoom), slotBody)
const rightCol = h('aside', { class: 'cv-side r' }, h('div', { class: 'cv-find' }, search, found), right, slot)
const strip = h('div', { class: 'cv-strip' })
const backPill = h('button', { class: 'cv-back', title: 'Revenir au cerveau', 'data-board-id': 'back' }, '← Cerveau ', h('small', {}, '· Échap'))
const center = h('div', { class: 'cv-center' }, canvas, bar, strip,
  h('div', { class: 'cv-foot' }, 'molette = zoom · glisser = déplacer · clic = à droite · double-clic = en grand · j / k = agent suivant'), backPill)
const cvEl = h('div', { class: 'cv' }, left, center, rightCol)
document.getElementById('board').append(cvEl)

let data = { nodes: [], links: [], events: [], daemon: {} }
const N = new Map()
let adj = new Map()
let view = localGet('cv-view') || 'rings'
let hidden = new Set(JSON.parse(localGet('cv-hidden') || '[]'))
let hover = null, selected = null, showNames = false
let lastSeq = null
const seenMsgs = new Set()
const seenCalls = new Map()
const fx = []
const cam = { x: 0, y: 0, k: 1, tx: 0, ty: 0, tk: 1, ox: null, oy: null, la: 1 }
let zoomed = false
let W = 0, H = 0, R = 300, heat = 1

function localGet(k) { try { return localStorage.getItem(k) } catch { return null } }
function localSet(k, v) { try { localStorage.setItem(k, v) } catch {} }

const ORGANS = ['organ:memoire', 'organ:radar', 'organ:hush', 'organ:ktlo', 'organ:acces']
const ORDER = ["jarvis","northwind","studio","floris"]
function layoutRings() {

  const spaces = data.nodes.filter((n) => n.kind === 'space' && !hidden.has(n.label)).sort((a, b) => ORDER.indexOf(a.label) - ORDER.indexOf(b.label))
  const weight = (s) => 1.5 + data.nodes.filter((n) => n.space === s.label && n.kind !== 'space')
    .reduce((w, n) => w + (HANDS.includes(n.kind) ? 0 : CAPS.includes(n.kind) ? 0.1 : 1), 0)
  const total = spaces.reduce((w, s) => w + weight(s), 0)
  let a = -Math.PI / 2
  const sector = {}
  for (const s of spaces) { const span = (weight(s) / total) * Math.PI * 2; sector[s.label] = [a, a + span]; a += span }
  const at = (n, r, ang) => { n.tx = Math.cos(ang) * r; n.ty = Math.sin(ang) * r; n.ang = ang }
  const spread = (list, [a0, a1], r, pad = 0.12) => {
    const span = a1 - a0, m = span * pad / 2
    list.forEach((n, i) => at(n, r, a0 + m + (span - 2 * m) * (list.length === 1 ? 0.5 : i / (list.length - 1))))
  }
  for (const n of data.nodes) if (n.kind === 'core') at(n, 0, 0)

  const organs = data.nodes.filter((n) => n.kind === 'organ').sort((a, b) => (ORGANS.indexOf(a.id) + 1 || 99) - (ORGANS.indexOf(b.id) + 1 || 99))
  organs.forEach((n, i) => at(n, R * 0.17, -Math.PI * 3 / 4 + (i * Math.PI * 2) / organs.length))
  for (const o of organs) {
    const ws = data.nodes.filter((n) => n.kind === 'worker' && n.parent === o.id)
    ws.forEach((w, i) => at(w, R * 0.26, o.ang + (i - (ws.length - 1) / 2) * 0.12))
  }
  for (const s of spaces) {
    const sec = sector[s.label]
    at(s, R * 0.34, (sec[0] + sec[1]) / 2)
    const subs = data.nodes.filter((n) => n.kind === 'subject' && n.space === s.label)
    spread(subs, sec, R * 0.56)

    const byParent = new Map()
    for (const ag of data.nodes.filter((n) => n.kind === 'agent' && n.space === s.label)) {
      if (!byParent.has(ag.parent)) byParent.set(ag.parent, [])
      byParent.get(ag.parent).push(ag)
    }
    for (const [pid, list] of byParent) {
      const p = N.get(pid) ?? s, base = p.kind === 'space' ? (sec[0] + sec[1]) / 2 : p.ang ?? 0
      const step = Math.min(0.16, (sec[1] - sec[0]) / (list.length + 1))
      list.forEach((ag, i) => at(ag, R * T.agentRing, base + (i - (list.length - 1) / 2) * step))
    }
  }

  const pull = new Map()
  for (const l of data.links) {
    const ag = N.get(l.s)
    if (l.kind !== 'use' || !ag || ag.ang == null || !visible(ag)) continue
    const w = 0.15 + Math.max(0, 1 - (Date.now() - l.at) / T.useFadeMs)
    const v = pull.get(l.t) ?? [0, 0]; v[0] += w * Math.cos(ag.ang); v[1] += w * Math.sin(ag.ang); pull.set(l.t, v)
  }
  const TAU = Math.PI * 2, wrap = (x) => ((x % TAU) + TAU) % TAU
  HANDS.forEach((kind, k) => {
    const list = data.nodes.filter((n) => n.kind === kind).sort((a, b) => a.label.localeCompare(b.label))
    const m = list.length, slot = (i) => -Math.PI / 2 + ((i + k / 3) / m) * TAU
    const home = (n, i) => (kind === 'rule' && N.get(`space:${n.space}`)?.ang != null ? N.get(`space:${n.space}`).ang : slot(i))
    const want = list.map((n, i) => { const v = pull.get(n.id); return { n, used: !!v, a: wrap(v ? Math.atan2(v[1], v[0]) : home(n, i)) } })
    want.sort((x, y) => x.a - y.a)

    let best = 0, bestCost = Infinity
    for (let r = 0; r < m; r++) {
      let cost = 0
      want.forEach((w, i) => { const d = Math.abs(wrap(slot((i + r) % m)) - w.a), dd = Math.min(d, TAU - d); cost += dd * dd * (w.used ? 20 : 1) })
      if (cost < bestCost) { bestCost = cost; best = r }
    }

    let c = 0, sn = 0
    want.forEach((w, i) => { const d = w.a - wrap(slot((i + best) % m)), wt = w.used ? 20 : 1; c += wt * Math.cos(d); sn += wt * Math.sin(d) })
    const phase = Math.atan2(sn, c)
    want.forEach((w, i) => at(w.n, R * (0.88 + k * 0.04), slot((i + best) % m) + phase))
  })
}

function forceStep() {
  const list = data.nodes.filter((n) => n.kind !== 'core' && visible(n))
  for (const n of data.nodes) if (n.kind === 'core') { n.tx = 0; n.ty = 0 }
  for (let i = 0; i < list.length; i++) {
    const a = list[i]
    for (let j = i + 1; j < list.length; j++) {
      const b = list[j]
      let dx = a.tx - b.tx, dy = a.ty - b.ty, d2 = dx * dx + dy * dy + 0.01
      if (d2 > 90000) continue
      const f = (T.repulse * heat * (CAPS.includes(a.kind) ? 0.3 : 1) * (CAPS.includes(b.kind) ? 0.3 : 1)) / d2, d = Math.sqrt(d2)
      dx /= d; dy /= d
      a.vx += dx * f; a.vy += dy * f; b.vx -= dx * f; b.vy -= dy * f
    }
  }
  for (const l of data.links) {
    const a = N.get(l.s), b = N.get(l.t)
    if (!a || !b || !visible(a) || !visible(b) || l.kind === 'peer') continue
    const len = T.springLen * (CAPS.includes(b.kind) ? 0.7 : l.kind === 'live' ? 0.8 : a.kind === 'core' && b.kind === 'space' ? 2.6 : a.kind === 'core' ? 0.8 : 1.2)
    const dx = b.tx - a.tx, dy = b.ty - a.ty, d = Math.hypot(dx, dy) || 1, f = (d - len) * T.spring * heat
    if (a.kind !== 'core') { a.vx += (dx / d) * f; a.vy += (dy / d) * f }
    b.vx -= (dx / d) * f; b.vy -= (dy / d) * f
  }
  for (const n of list) {
    const g = T.gravity * heat * (CAPS.includes(n.kind) ? 0.05 : 1)
    n.vx -= n.tx * g; n.vy -= n.ty * g
    n.vx *= T.damping; n.vy *= T.damping
    n.tx += Math.max(-20, Math.min(20, n.vx)); n.ty += Math.max(-20, Math.min(20, n.vy))
  }
  heat = Math.max(0.15, heat * 0.995)
}

function relayout() {
  if (view === 'rings') layoutRings()
  else {

    heat = 1
    layoutRings()
    for (const n of data.nodes) { n.vx = 0; n.vy = 0 }
  }
}

function ingest(d) {
  if (!d || !Array.isArray(d.nodes)) return
  const keep = new Map(N)
  N.clear()
  for (const n of d.nodes) {
    const old = keep.get(n.id)
    const p = old ?? (n.parent && keep.get(n.parent)) ?? keep.get('core')
    N.set(n.id, Object.assign(n, { x: p?.x ?? 0, y: p?.y ?? 0, tx: old?.tx, ty: old?.ty, vx: 0, vy: 0, fresh: !old, born: old?.born ?? performance.now() }))
  }
  const names = new Map()
  for (const n of d.nodes) if (n.kind === 'agent') names.set(n.label, (names.get(n.label) ?? 0) + 1)

  for (const n of d.nodes) if (n.kind === 'agent' && names.get(n.label) > 1) n.label = `${n.label} ·${n.id.slice(6, 10)}`
  adj = new Map(d.nodes.map((n) => [n.id, new Set()]))
  for (const l of d.links) { adj.get(l.s)?.add(l.t); adj.get(l.t)?.add(l.s) }
  const firstLoad = lastSeq === null
  data = d

  if (view === 'links' && !firstLoad) {
    for (const n of d.nodes) if (n.tx == null) { const p = N.get(n.parent) ?? N.get(`space:${n.space}`) ?? N.get('core'); n.tx = (p?.tx ?? 0) + (Math.random() - 0.5) * 20; n.ty = (p?.ty ?? 0) + (Math.random() - 0.5) * 20; heat = Math.max(heat, 0.4) }
  } else relayout()
  if (firstLoad) { for (const n of d.nodes) { n.x = n.tx ?? 0; n.y = n.ty ?? 0 } }

  const fresh = d.events.filter((e) => lastSeq !== null && e.seq > lastSeq)
  for (const e of fresh.slice(-6)) fx.push({ kind: 'comet', path: chain(e.node), t0: performance.now(), color: N.get(e.node) ? stateTint(N.get(e.node)) : P.amber })
  lastSeq = d.events.reduce((m, e) => Math.max(m, e.seq), lastSeq ?? 0)

  for (const c of d.calls ?? []) {
    const had = seenCalls.has(c.id), back = seenCalls.get(c.id)
    const tint = N.get(c.from) ? color(N.get(c.from)) : P.amber
    if (!firstLoad && !had) fx.push({ kind: 'comet', path: [c.from, c.to], t0: performance.now(), color: tint, ms: T.callMs })
    if (!firstLoad && c.back && !back) fx.push({ kind: 'comet', path: [c.to, c.from], t0: performance.now() + (had ? 0 : T.callMs), color: c.err ? STATE_COLOR.down : tint, ms: T.callMs })
    seenCalls.set(c.id, !!c.back)
  }

  for (const m of d.messages ?? []) {
    if (!firstLoad && !seenMsgs.has(m.id)) fx.push({ kind: 'comet', path: [m.from, m.to], t0: performance.now(), color: N.get(m.from) ? color(N.get(m.from)) : P.amber, ms: T.msgMs, text: m.text.length > 42 ? m.text.slice(0, 41) + '…' : m.text })
    seenMsgs.add(m.id)
  }
  for (const l of d.links) if (l.kind === 'use') { const t = N.get(l.t); if (t) t.usedAt = Math.max(t.usedAt ?? 0, l.at) }
  if (selected && !N.has(selected)) selected = null
  renderSides(fresh.map((e) => e.seq))
  renderFound()
  renderBar()
}

function chain(id) {
  const path = []
  let n = N.get(id)
  while (n && path.length < 6) {
    path.unshift(n.id)
    if (n.kind === 'core') break
    const up = n.kind === 'agent' || n.kind === 'worker' ? n.parent : n.kind === 'subject' || n.kind === 'rule' || CAPS.includes(n.kind) ? `space:${n.space}` : 'core'
    n = N.get(up)
  }
  if (path[0] !== 'core') path.unshift('core')
  return path
}

const stateTint = (n) => color(n)

const ago = (t) => { if (!t) return ''; const s = Math.max(0, (Date.now() - t) / 1000); return s < 60 ? `${s | 0} s` : s < 3600 ? `${(s / 60) | 0} min` : s < 86400 ? `${(s / 3600) | 0} h` : `${(s / 86400) | 0} j` }
const clock = (t) => new Date(t).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })

const radarAlerts = (n) => (n?.items ?? []).filter((i) => i.level === 'urgent')
const stateLabel = (n) => STATE_LABEL[n.state]

const taskAside = (o) => { const t = o.services ?? []; if (!t.length) return ''; if (t.some((x) => x.state === 'down')) return 'arrêté'
  const p = t.find((x) => x.every); return p ? (p.lastRun ? ago(p.lastRun) : '') : ago(Math.min(...t.map((x) => x.since ?? Date.now()))) }
const where = (n) => { const p = N.get(n.parent); return p && p.kind === 'subject' ? `${n.space}/${p.label}` : n.space }

function waitList() {
  const ag = data.nodes.filter((n) => n.kind === 'agent')
  return [
    ...data.nodes.filter((n) => n.waits && shown(n)).map((n) => ({ n, sub: n.waits.sub, aside: n.waits.aside })),
    ...ag.filter((n) => n.state === 'waiting').map((n) => ({ n, sub: n.note || where(n), aside: 'question' })),
    ...ag.filter((n) => n.state === 'done').map((n) => ({ n, sub: n.note || where(n), aside: 'fini' })),
  ]
}
const dotTint = (n) => stateTint(n)

const ico = (n, px = 16) => icon(n, dotTint(n), px)

const bigable = (n) => !!n && (!!n.board || n.kind === 'agent')
function item(n, sub, aside, cls = '') {
  const el = h('div', { class: `cv-item${cls}${selected === n.id ? ' sel' : ''}`, 'data-board-id': `node:${n.id}`, title: bigable(n) ? 'double-clic : en grand' : '' },
    ico(n, cls ? 28 : 14), h('span', { class: 't' }, n.label), h('span', { class: 'a' }, aside ?? ''), sub ? h('span', { class: 's' }, sub) : null)
  el.onclick = () => select(n.id, true)
  el.ondblclick = () => { if (bigable(n)) { select(n.id); zoom(true) } }
  return el
}

const sysSub = (n) => n.state === 'down' ? 'arrêté' : !asks(n) ? null
  : n.id === 'organ:radar' ? radarAlerts(n)[0]?.title : n.id === 'organ:ktlo' ? n.inbox?.[0]?.title : n.waits?.sub ?? n.note

const agentSub = (n) => {
  if (n.state === 'waiting') return n.note ? n.note.replace(/\s+/g, ' ') : null
  const d = n.live?.now
  if (n.state === 'running' && d) return d.tool ? doingLine(d) : d.write ? 'Écrit…' : 'Réfléchit…'
  return n.state === 'done' && n.live?.gist ? n.live.gist.replace(/^\s*(✅|👉)\s*/, '') : null
}
const doingLine = (d) => { const k = kindOf(d.tool), w = k === 'read' || k === 'edit' ? d.what.split('/').pop() : d.what; return `${VERB[k]?.[0] ?? 'Appelle'} ${w || d.tool}` }
const agentItem = (n) => item(n, agentSub(n), ago(n.since), ' ag')

let burn = null
const usd = (n) => `${n >= 100 ? Math.round(n) : n.toFixed(n >= 10 ? 1 : 2)} $`
const hm = (t) => new Date(t).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
const dayHm = (t) => (new Date(t).toDateString() === new Date().toDateString() ? hm(t) : new Date(t).toLocaleString('fr-FR', { weekday: 'short', hour: '2-digit', minute: '2-digit' }))
const dayNum = (t) => new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })

const windowTone = (w) => (!w ? '' : w.pct >= w.limit ? 'ko' : w.atLimit ? 'hot' : 'ok')
const budgetTone = (b) => (!b ? '' : b.spent >= b.budget ? 'ko' : b.projected > b.budget ? 'hot' : 'ok')
function windowVerdict(w) {
  if (!w) return 'pas de relevé'
  if (w.pct >= w.limit) return `bascule passée · reset ${dayHm(w.resetsAt)}`
  if (w.atLimit) return `${w.limit} % à ${dayHm(w.atLimit)} · reset ${dayHm(w.resetsAt)}`
  return `tient jusqu'au reset ${dayHm(w.resetsAt)}`
}
const budgetVerdict = (b) => `fin de mois projetée ${usd(b.projected)} · ${usd(b.perWorkday)} / jour ouvré`

function burnBlock() {
  if (!burn?.accounts) return null
  const A = burn.accounts
  const gauge = (name, pct, limit, tone, sub) => h('div', { class: 'cv-mini', title: sub },
    h('div', { class: 'cv-mini-h' }, h('span', {}, name), h('b', { class: tone }, `${Math.round(pct)} %`)),
    h('span', { class: 'cv-gauge' }, h('i', { class: tone, style: `width:${Math.min(100, pct)}%` }), limit != null ? h('b', { style: `left:${limit}%` }) : null))
  const plan = (a) => { const w = A[a]?.five_hour; return gauge(a, w?.pct ?? 0, w?.limit, windowTone(w), `${a} 5 h · ${windowVerdict(w)}`) }
  const b = A.litellm?.budget
  const el = h('div', { class: 'cv-burn', 'data-board-id': 'burn', title: 'Ouvrir les burn-down' },
    h('h2', {}, 'Forfaits', h('b', {}, '5 h · mois')),
    h('div', { class: 'cv-minis' }, plan('team'), plan('team·'),
      b ? gauge('litellm', (b.spent / b.budget) * 100, null, budgetTone(b), `litellm · ${usd(b.spent)} / ${usd(b.budget)} · ${budgetVerdict(b)}`) : gauge('litellm', 0, null, '', 'pas de relevé')))
  el.onclick = () => openBurn()
  return el
}

let eveningOpen = false
function eveningBlock(groups) {
  if (!isEvening(Date.now())) return null
  const open = groups.flatMap((g) => g.agents.map((a) => [a, g.subject ?? g.space ?? '']))
  const moon = sv('svg', { class: 'cv-moon', viewBox: '-6 -6 12 12', width: 13, height: 13 }, sv('path', { d: 'M2.5,-4.33 A5,5 0 1,0 2.5,4.33 A4.5,4.5 0 0,1 2.5,-4.33 Z' }))
  const head = h('div', { class: `cv-eve-h${open.length ? ' click' : ''}`, title: open.length ? (eveningOpen ? 'Replier' : 'Voir les agents encore ouverts') : '' },
    moon, h('b', {}, 'Soir'), h('span', {}, eveningLabel(open.length)))
  if (open.length) head.onclick = () => { eveningOpen = !eveningOpen; renderSides() }
  return h('div', { class: 'cv-eve', 'data-board-id': 'evening' }, head,
    eveningOpen && open.length ? h('div', { class: 'cv-eve-l' }, ...open.map(([a, where]) => item(a, null, where))) : null)
}

const burnPanel = h('div', { class: 'cv-burnp', hidden: true, 'data-board-id': 'burn-panel' })
burnPanel.onclick = (e) => { if (e.target === burnPanel) closeBurn() }
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !burnPanel.hidden) { e.stopImmediatePropagation(); closeBurn() } }, true)
function openBurn() { burnPanel.hidden = false; renderBurn() }
function closeBurn() { burnPanel.hidden = true }

const helpPanel = h('div', { class: 'cv-burnp', hidden: true, 'data-board-id': 'help-panel' })
helpPanel.onclick = (e) => { if (e.target === helpPanel) closeHelp() }
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !helpPanel.hidden) { e.stopImmediatePropagation(); closeHelp() } }, true)
function closeHelp() { helpPanel.hidden = true }
function openHelp() {
  const fake = (state, extra = {}) => ({ kind: 'agent', space: 'jarvis', state, id: `help:${state}`, ...extra })
  const svcFake = (state) => ({ kind: 'organ', state, id: `help:svc:${state}` })
  const row = (n, t, d) => h('div', { class: 'cv-hrow' }, ico(n, 34), h('div', {}, h('b', {}, t), h('span', {}, d)))
  const close = h('button', { class: 'cv-bclose', title: 'Fermer (Échap)' }, '×'); close.onclick = closeHelp
  const spaces = ORDER.map((sp) => h('span', { class: 'cv-chip' }, h('i', { style: `background:${SPACE_COLOR[sp]}` }), sp))
  morph(helpPanel, h('div', { class: 'cv-bbox cv-help' },
    h('div', { class: 'cv-btop' }, h('h2', {}, 'Lire le cerveau'), close),
    h('p', {}, "Deux choses vivent. L'agent, un losange : une session avec un modèle, qui travaille sur un sujet puis se ferme. Sa couleur dit où il travaille, le signe dedans dit où il en est. Seul ce qui attend ton geste pulse."),
    h('div', { class: 'cv-hgrid' },
      row(fake('waiting'), "t'attend", 'une question, une permission, une alerte : réponds depuis sa carte'),
      row(fake('review'), 'à revoir', 'ses commits attendent ta revue : le clic ouvre la revue'),
      row(fake('done'), 'à toi', 'son tour est fini : relire, répondre ou clore'),
      row(fake('running'), 'tourne', 'il travaille')),
    h('p', {}, "Plein : l'agent existe, sa session est ouverte. Creux : il n'existe pas, ou plus. Dans la fiche d'un sujet, un ticket se dessine comme l'agent qu'il sera."),
    h('div', { class: 'cv-hgrid' },
      row({ kind: 'ticket', space: 'jarvis', state: 'launch', id: 'help:launch' }, 'à lancer', 'ticket prêt : le clic ouvre le lancement'),
      row({ kind: 'ticket', space: 'jarvis', state: 'refine', id: 'help:refine' }, 'à raffiner', 'il manque le repo, le point d\'entrée ou le critère de fin'),
      row({ kind: 'ticket', space: 'jarvis', state: 'blocked', id: 'help:blocked' }, 'bloqué', 'attend un autre ticket'),
      row(fake('closed'), 'fermé', 'session close, à rouvrir depuis la fiche du sujet')),
    h('p', {}, "Le service, un petit hexagone orange comme jarvisd : un process permanent, sans modèle (radar, KTLO, hush, accès). Il ne travaille pas sur un sujet, il est là ; il lance des agents sur une règle ou sur ton clic."),
    h('div', { class: 'cv-hgrid' },
      row(svcFake('waiting'), "t'attend", 'une alerte, un clic KTLO, un accès à refaire'),
      row(svcFake('running'), 'tourne', 'plein, sans orbite'),
      row(svcFake('idle'), 'au repos', 'creux'),
      row(svcFake('down'), 'arrêté', 'barré : à relancer')),
    h('h3', {}, 'Couleurs'),
    h('p', {}, "Chaque espace a sa couleur ; l'orange est celle du système : jarvisd au centre, ses services (radar, KTLO, hush, accès) et les agents qu'ils lancent.",
      h('span', { class: 'cv-hrow', style: 'display:inline-flex;margin-left:8px;vertical-align:middle' }, ico({ kind: 'worker', id: 'help:sys', state: 'running' }, 22))),
    h('div', { class: 'cv-hchips' }, ...spaces, h('span', { class: 'cv-chip' }, h('i', { style: `background:${P.amber}` }), 'système')),
    h('h3', {}, 'Le reste du graphe situe, il ne signale rien'),
    h('p', {}, "Grand hexagone : jarvisd. Anneau : un espace. Rond : un sujet ; il grossit et bat quand tu y as travaillé récemment. La ceinture pâle, orange comme le système : mods (carrés), skills (anneaux), outils (points) ; les déclencheurs (triangles) gardent la couleur de leur espace. Ils s'allument quand un agent s'en sert. Un clic met un nœud et ses voisins en avant, le reste s'efface."),
    h('h3', {}, 'Gestes'),
    h('p', {}, 'clic = la carte à droite · double-clic = en grand · j / k = agent suivant · Échap = retour · molette = zoom · glisser = déplacer · / = chercher'),
    h('p', {}, "Un agent fermé quitte le graphe ; fermé par erreur, « Rouvrir » est en bas de son sujet (24 h).")))
  helpPanel.hidden = false
}

const SVG = 'http://www.w3.org/2000/svg'
const sv = (tag, attrs = {}, ...kids) => { const e = document.createElementNS(SVG, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); e.append(...kids); return e }

function chart({ start, end, max, points, pace, limit, limitLabel, proj, fmtY, fmtX, tone, gaps = [], W = 560, yTicks = [0, max / 2, max] }) {
  const Hh = 200, L = 44, R = 14, T = 14, B = 26
  const x = (t) => L + ((t - start) / (end - start)) * (W - L - R)
  const y = (v) => T + (1 - Math.min(v, max) / max) * (Hh - T - B)
  const now = Math.min(Date.now(), end)
  const g = sv('svg', { viewBox: `0 0 ${W} ${Hh}`, class: 'cv-chart', role: 'img' })
  for (const v of yTicks) {
    g.append(sv('line', { x1: L, x2: W - R, y1: y(v), y2: y(v), class: 'grid' }), sv('text', { x: L - 6, y: y(v) + 4, class: 'ax', 'text-anchor': 'end' }, fmtY(v)))
  }
  const ticks = fmtX.ticks(start, end)
  for (const t of ticks) g.append(sv('text', { x: x(t), y: Hh - 8, class: 'ax', 'text-anchor': 'middle' }, fmtX.label(t)))
  if (pace) g.append(sv('polyline', { points: pace.map(([t, v]) => `${x(t)},${y(v)}`).join(' '), class: 'pace' }))
  if (limit != null) g.append(sv('line', { x1: L, x2: W - R, y1: y(limit), y2: y(limit), class: 'limit' }), sv('text', { x: W - R, y: y(limit) - 4, class: 'ax lim', 'text-anchor': 'end' }, limitLabel))

  const at = (t) => [...points].reverse().find(([pt]) => pt <= t)?.[1] ?? 0
  const pts = [...points, [now, points.at(-1)[1]], ...gaps.flatMap(([a, b]) => [[a, at(a)], [b, at(b)]])].filter(([t]) => t <= now).sort((p, q) => p[0] - q[0])
  const inGap = (a, b) => gaps.some(([g0, g1]) => a >= g0 && b <= g1 && b > a)
  const step = pts.map(([t, v], i) => (!i ? `M${x(t)},${y(v)}` : inGap(pts[i - 1][0], t) ? `L${x(t)},${y(v)}` : `L${x(t)},${y(pts[i - 1][1])} L${x(t)},${y(v)}`)).join(' ')
  const solid = pts.map(([t, v], i) => (!i ? `M${x(t)},${y(v)}` : inGap(pts[i - 1][0], t) ? `M${x(t)},${y(v)}` : `L${x(t)},${y(pts[i - 1][1])} L${x(t)},${y(v)}`)).join(' ')

  if (pts[0][0] > start) g.append(sv('line', { x1: x(start), y1: y(0), x2: x(pts[0][0]), y2: y(pts[0][1]), class: 'pace' }))
  g.append(sv('path', { d: `${step} L${x(now)},${y(0)} L${x(pts[0][0])},${y(0)} Z`, class: `area ${tone}` }), sv('path', { d: solid, class: `line ${tone}` }))
  for (const [a, b] of gaps) g.append(sv('line', { x1: x(a), y1: y(at(a)), x2: x(Math.min(b, now)), y2: y(at(Math.min(b, now))), class: `gap ${tone}` }))

  const projPts = !proj ? null : Array.isArray(proj[0]) ? proj : [[now, pts.at(-1)[1]], proj]
  if (projPts) g.append(sv('polyline', { points: projPts.map(([t, v]) => `${x(t)},${y(v)}`).join(' '), class: `proj ${tone}`, fill: 'none' }))
  g.append(sv('line', { x1: x(now), x2: x(now), y1: T, y2: Hh - B, class: 'now' }), sv('circle', { cx: x(now), cy: y(pts.at(-1)[1]), r: 4, class: `dot ${tone}` }))

  const cross = sv('line', { y1: T, y2: Hh - B, class: 'cross', visibility: 'hidden' })
  const tip = sv('text', { class: 'tip', visibility: 'hidden' })
  g.append(cross, tip, sv('rect', { x: L, y: T, width: W - L - R, height: Hh - T - B, fill: 'transparent' }))
  g.onmousemove = (e) => {
    const r = g.getBoundingClientRect(), px = ((e.clientX - r.left) / r.width) * W
    const t = start + ((px - L) / (W - L - R)) * (end - start)
    if (t < start || t > end) return
    const v = t < pts[0][0] ? null : t <= now ? [...pts].reverse().find(([pt]) => pt <= t)?.[1] ?? 0 : projAt(projPts, t)
    cross.setAttribute('x1', px); cross.setAttribute('x2', px); cross.setAttribute('visibility', 'visible')
    const unknown = gaps.some(([a, b]) => t > a && t < b)
    tip.textContent = `${fmtX.tip(t)} · ${unknown ? 'non mesuré' : v == null ? '—' : fmtY(v)}${t > now && v != null ? ' (projeté)' : ''}`
    tip.setAttribute('x', Math.min(px + 8, W - 150)); tip.setAttribute('y', T + 12); tip.setAttribute('visibility', 'visible')
  }
  g.onmouseleave = () => { cross.setAttribute('visibility', 'hidden'); tip.setAttribute('visibility', 'hidden') }
  return g
}

const projAt = (pp, t) => {
  if (!pp || t > pp.at(-1)[0]) return null
  const i = pp.findIndex(([pt]) => pt >= t)
  if (i <= 0) return pp[0][1]
  const [[t0, v0], [t1, v1]] = [pp[i - 1], pp[i]]
  return v0 + ((v1 - v0) * (t - t0)) / (t1 - t0 || 1)
}

const hoursAxis = { ticks: (a, b) => [a, a + (b - a) / 2, b], label: hm, tip: hm }
const daysAxis = (n) => ({ ticks: (a, b) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n), label: (t) => new Date(t).toLocaleDateString('fr-FR', { weekday: 'short' }), tip: dayHm })
const monthAxis = { ticks: (a, b) => [a, a + (b - a) / 3, a + (2 * (b - a)) / 3, b - 1], label: dayNum, tip: (t) => `${dayNum(t)} ${hm(t)}` }

function windowChart(w, axis) {
  if (!w?.points) return h('div', { class: 'cv-empty' }, 'Pas de relevé dans cette fenêtre.')
  const start = Date.parse(w.start), end = Date.parse(w.resetsAt), now = Date.now()
  const proj = w.perHour > 0 && w.projection ? w.projection : w.perHour > 0 ? (() => { const tEnd = w.atFull ? Date.parse(w.atFull) : end; return [tEnd, Math.min(100, w.pct + (w.perHour * (tEnd - now)) / 3600e3)] })() : null
  return chart({ start, end, max: 100, points: w.points, pace: [[start, 0], [end, 100]], limit: w.limit, limitLabel: `bascule ${w.limit} %`, proj, fmtY: (v) => `${Math.round(v)} %`, fmtX: axis, tone: windowTone(w), gaps: w.gaps ?? [] })
}

function budgetChart(b) {
  const start = Date.parse(b.start), end = Date.parse(b.end), now = Date.now()
  return chart({ start, end, max: Math.max(b.budget, b.projected) * 1.08, points: b.points, pace: b.ideal, limit: b.budget, limitLabel: `budget ${usd(b.budget)}`, proj: [end, b.projected], fmtY: (v) => `${Math.round(v)} $`, fmtX: monthAxis, tone: budgetTone(b), W: 1140, yTicks: [0, b.budget / 2, b.budget] })
}

function renderBurn() {
  if (burnPanel.hidden || !burn?.accounts) return
  const A = burn.accounts
  const card = (title, head, verdict, tone, body) => h('div', { class: 'cv-bcard' },
    h('div', { class: 'cv-bhead' }, h('span', {}, title), h('b', { class: tone }, head)), h('div', { class: `cv-bverd ${tone}` }, verdict), body)
  const foot = (x) => {
    const c = x.capacity, subs = x.subjects.slice(0, 4).map((t) => `${t.name} ${Math.round(t.share * 100)} %`).join(' · ')
    return h('div', { class: 'cv-bfoot' }, `${usd(x.month)} équivalent API ce mois${c ? ` · capacité mesurée ${usd(c.usdPerMonth)}/mois${c.ratio ? ` (×${Math.round(c.ratio)} le prix)` : ''}` : ''}${subs ? ` · ${subs}` : ''}`)
  }
  const plan = (a) => {
    const x = A[a]
    if (!x) return null
    return h('section', {}, h('h3', {}, a),
      h('div', { class: 'cv-bgrid' },
        card('5 heures', `${x.five_hour?.pct ?? '?'} %`, windowVerdict(x.five_hour), windowTone(x.five_hour), windowChart(x.five_hour, hoursAxis)),
        card('7 jours', `${x.seven_day?.pct ?? '?'} %`, windowVerdict(x.seven_day), windowTone(x.seven_day), windowChart(x.seven_day, daysAxis(7)))),
      foot(x))
  }
  const l = A.litellm, b = l?.budget
  const close = h('button', { class: 'cv-bclose', title: 'Fermer (Échap)' }, '×')
  close.onclick = closeBurn
  morph(burnPanel, h('div', { class: 'cv-bbox' },
    h('div', { class: 'cv-btop' }, h('h2', {}, 'Burn-down des forfaits', h('b', {}, `relevé ${hm(burn.at)}`)), close),
    plan('team'), plan('team·'),
    b ? h('section', {}, h('h3', {}, 'litellm'),
      card('Mois', `${usd(b.spent)} / ${usd(b.budget)}`, `${budgetVerdict(b)} · aujourd'hui ${usd(b.day)} / ${usd(b.dayBudget)}`, budgetTone(b), budgetChart(b)), foot(l)) : null))
}

function renderSides(freshSeqs = []) {
  const agents = data.nodes.filter((n) => n.kind === 'agent')
  const wl = waitList()
  const running = agents.filter((n) => n.state === 'running')
  const groups = roster(data.nodes, ORDER)

  const sys = data.nodes.filter((n) => living(n) && n.kind !== 'agent').sort((a, b) => (a.kind === 'worker') - (b.kind === 'worker') || (asks(b) - asks(a)) || a.label.localeCompare(b.label))

  const asking = wl.filter((w) => !living(w.n))
  const waitingAg = agents.filter((n) => n.state === 'waiting').length
  morph(left, ...[
    eveningBlock(groups),
    burnBlock(),
    asking.length ? h('div', { 'data-board-id': 'asking' }, h('h2', {}, "T'attend", h('b', {}, String(asking.length))), ...asking.map((w) => item(w.n, w.sub, w.aside))) : null,
    h('div', { 'data-board-id': 'roster' }, h('h2', {}, 'Agents', h('b', {}, [waitingAg && `${waitingAg} t'attend`, running.length && `${running.length} au travail`].filter(Boolean).join(' · ') || String(agents.length))),
      ...(groups.length ? groups.flatMap((g) => [

        ...(g.space !== groups[groups.indexOf(g) - 1]?.space ? [h('div', { class: 'cv-spc', style: `color:${SPACE_COLOR[g.space] ?? SPACE_COLOR.ailleurs}` }, g.space)] : []),
        g.subject && g.subject !== g.space ? h('div', { class: 'cv-grp' }, g.subject) : null,
        ...g.agents.map(agentItem)]) : [h('div', { class: 'cv-empty' }, 'Aucun agent ouvert.')])),
    sys.length ? h('div', { 'data-board-id': 'system' }, h('div', { class: 'cv-spc', style: `color:${P.amber}` }, 'services'),
      ...sys.flatMap((n, i) => [n.kind === 'worker' && sys[i - 1]?.kind !== 'worker' ? h('div', { class: 'cv-grp' }, 'agents lancés par les services') : null,
        item(n, sysSub(n), n.kind === 'organ' ? taskAside(n) : ago(n.since), ' ag')]).filter(Boolean)) : null,
  ].filter(Boolean))
  renderSlot()
  if (zoomed) renderStrip()
  const typing = document.activeElement === kbInput, caret = kbInput.selectionStart
  const refocus = keepFocus()
  const scrolled = rightCol.scrollTop

  const inner = ['.cv-last', '.cv-front', '.side'].map((q) => [q, right.querySelector(q)?.scrollTop ?? null])
  const card = detailCard()
  rightCol.classList.toggle('agent', card.classList.contains('cv-acard'))
  morph(right, card)
  rightCol.scrollTop = scrolled
  for (const [q, top] of inner) { const el = right.querySelector(q); if (el && top != null) el.scrollTop = top }
  if (typing && kbInput.isConnected) { kbInput.focus(); kbInput.setSelectionRange(caret, caret) }
  refocus()
}

function briefBlock(b) {
  if (!b?.pistes?.length) return null
  const shown = b.changes.slice(0, 6), more = b.changes.length - shown.length
  return h('div', { class: 'cv-brief', 'data-board-id': 'brief' },
    h('h2', {}, 'Pistes', b.stale ? h('span', { class: 'cv-old', title: 'Des choses ont bougé depuis que ces pistes ont été écrites' }, 'ancien') : null),
    h('ol', {}, ...b.pistes.map((p) => h('li', {}, p.replace(/^\s*\d+[.)]\s*/, '')))),
    b.stale && shown.length ? h('div', { class: 'cv-chg' }, ...shown.map((c) => h('div', { title: c.line },
      h('b', {}, c.where), ' ', c.line.replace(/^[0-9a-f]{6,}\s+/, ''))), more > 0 ? h('div', { class: 'more' }, `+ ${more}`) : null) : null)
}

const line = (title, sub, aside, url) => {
  const el = h(url ? 'a' : 'div', { class: 'cv-line', ...(url ? { href: url, target: '_blank', rel: 'noopener' } : {}) },
    h('span', { class: 't' }, title), h('span', { class: 'a' }, aside ?? ''), sub ? h('span', { class: 's' }, sub) : null)
  return el
}

const kbInput = h('input', { class: 'cv-search', placeholder: 'kb search… (regex)', 'data-board-id': 'kb-q' })
kbInput.onclick = (e) => e.stopPropagation()
kbInput.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Enter') kbInput.parentElement?.querySelector('[data-board-id="action:kbSearch"]')?.click() }
const none = (t) => h('div', { class: 'cv-empty' }, t)
function organBlock(n) {
  const acts = (...b) => h('div', { class: 'cv-acts' }, ...b)
  if (n.id === 'organ:memoire') {
    const q = kbInput
    return h('div', { class: 'cv-organ' }, h('h3', {}, `Appris récemment${n.today ? ` · +${n.today} aujourd'hui` : ''}`),
      ...(n.recent?.length ? n.recent.map((x) => line(x.key || x.kind, x.text, `${x.kind} · ${x.date ?? ''}`)) : [none('Rien encore.')]),
      q, acts(actionButton('kbSearch', () => ({ q: q.value.trim() }), { mount: false, label: 'Chercher' })))
  }
  if (n.id === 'organ:radar') return h('div', { class: 'cv-organ' }, h('h3', {}, 'Levé'),
    ...(n.items?.length ? n.items.map((i) => line(`${i.level === 'urgent' ? '● ' : ''}${i.title}`, i.detail, i.at ? ago(i.at) : '', i.url)) : [none('Rien ne demande ton attention.')]),
    acts(actionButton('radarBrief', {}, { mount: false })))
  if (n.id === 'organ:hush') return h('div', { class: 'cv-organ' }, h('h3', {}, 'Dernières dictées'),
    ...(n.dictations?.length ? n.dictations.map((d) => line(d.app ?? '', d.text, d.at ? ago(d.at) : '')) : [none('Aucune dictée.')]),
    acts(actionButton('hushToggle', {}, { mount: false }), actionButton('hushShare', {}, { mount: false })))
  if (n.id === 'organ:ktlo') return h('div', { class: 'cv-organ' }, h('h3', {}, "T'attend"),
    ...(n.inbox?.length ? n.inbox.map((i) => line(i.title, i.detail, i.task, i.url)) : [none('Rien. La maintenance se débrouille.')]),
    acts(actionButton('ktloTick', {}, { mount: false })))
  return null
}
const modulesBlock = (n) => n.modules?.length ? h('div', { class: 'cv-organ' }, h('h3', {}, 'Modules'), ...n.modules.map((m) => line(m.label, m.does))) : null

const keep = (el) => { const ph = h('div', { class: 'cv-keep' }); ph.keep = el; return ph }

const opened = new Set()
function foldBox(key, title, ...kids) {
  const d = h('details', { class: 'cv-fold', 'data-board-id': `fold:${key}` }, h('summary', {}, title), ...kids)
  d.open = opened.has(key)
  d.ontoggle = () => { d.open ? opened.add(key) : opened.delete(key) }
  return d
}
const say = (e) => h('div', { class: `cv-say ${e.role}` }, h('div', { class: 'who' }, e.role === 'user' ? 'toi' : 'agent'), h('div', { class: 'txt' }, md(e.text)))

function gistBlock(n, L, pending) {
  if (pending && (!L?.at || !pending.at || Date.parse(L.at) < Date.parse(pending.at) - 120e3)) return null
  const mid = !pending && (n.state === 'running' || n.state === 'waiting')
  const big = (el) => { el.ondblclick = (e) => { e.stopPropagation(); zoom(true) }; el.title = 'Double-clic : le message entier'; return el }
  if (mid) return big(h('div', { class: 'cv-now' }, h('i', { style: `background:${stateTint(n)};box-shadow:0 0 8px ${stateTint(n)}` }),
    h('div', {}, L?.now ?? 'Il démarre…', L?.at ? h('small', {}, `il y a ${ago(Date.parse(L.at))}`) : null)))
  if (!L) return h('div', { class: 'cv-empty' }, 'Rien dit encore.')
  const ask = L.tail.some((p) => p.startsWith('❓'))
  return big(h('div', { class: 'cv-gist' },
    h('div', { class: 'cv-said' }, `l'agent · il y a ${ago(Date.parse(L.at))}`),
    h('div', { class: 'cv-head' }, md(L.head)),
    L.tail.length ? h('div', { class: `cv-tail${ask ? ' ask' : ''}` }, md(L.tail.join('\n\n'))) : null))
}
const moreLine = (L) => {
  if (!L?.hidden) return null
  const b = h('button', { class: 'cv-more', 'data-board-id': 'agent:more' }, `+ ${L.hidden} ligne${L.hidden > 1 ? 's' : ''} de détail`)
  b.onclick = (e) => { e.stopPropagation(); zoom(true) }
  return b
}

function agentCard(n) {
  const sid = n.id.slice(6), live = n.state !== 'closed'

  const pv = live ? bridgeView(sid, renderSides) : null
  const t = live && pv === null ? agentThread(sid, renderSides) : null
  if (!live) hidePilot()
  const es = t?.entries ?? []
  const li = es.map((e) => e.role).lastIndexOf('agent'), last = li >= 0 ? es[li] : null
  const action = !t ? null : t.pending ? askBlock(sid, t.pending, { rerender: renderSides, reload: () => reloadThread(sid) })
    : n.state === 'waiting' ? permBlock() : keep(composeBox(sid))

  const close = live ? stopButton(sid, 'Fermer') : null
  const front = !live ? h('div', { class: 'cv-acts' }, actionButton('reopen', { sid }, { mount: false }))
    : pv ? h('div', { class: 'cv-main' }, keep(bridgeTurns(sid, pv, { last: zoomed ? 5 : 1 })),
      h('div', { class: 'cv-front' }, pv.pending ? keep(bridgePending(sid, pv)) : keep(bridgeCompose(sid, pv.busy))), close ? h('div', { class: 'cv-acts' }, close) : null)
    : !t ? h('div', { class: 'cv-main' }, h('div', { class: 'cv-empty' }, 'Lecture du fil…'), h('div', { class: 'cv-acts' }, close))
      : zoomed ? h('div', { class: 'cv-main' },
        h('div', { class: 'cv-said' }, `l'agent · ${last?.at ? `il y a ${ago(Date.parse(last.at))}` : ''}`),
        last ? h('div', { class: 'cv-last' }, md(last.text)) : h('div', { class: 'cv-empty' }, 'Rien dit encore.'),
        h('div', { class: 'cv-front' }, action), close ? h('div', { class: 'cv-acts' }, close) : null)
        : h('div', { class: 'cv-main' }, gistBlock(n, t.last, t.pending), h('div', { class: 'cv-front' }, action), close ? h('div', { class: 'cv-acts' }, close) : null, t.pending ? null : moreLine(t.last))
  const before = zoomed ? (li >= 0 ? es.slice(0, li) : es).slice(-6) : []
  const rows = [['sujet', where(n)], ['session', n.session !== n.label && n.session], ['depuis', n.since && ago(n.since)]].filter(([, v]) => v)
  const files = t?.files?.length ? h('div', { class: 'cv-files' }, 'ouverts : ', t.files.map((f) => f.split('/').pop()).join(' · ')) : null
  const big = h('button', { class: 'cv-slot-zoom cv-zoom', 'data-board-id': 'zoom-agent', title: zoomed ? 'Revenir au cerveau (Échap)' : 'En grand (double-clic) · Échap pour revenir' }, zoomed ? '⤡' : '⤢')
  big.onclick = (e) => { e.stopPropagation(); zoom(!zoomed) }
  return h('div', { class: 'cv-card cv-acard', 'data-board-id': 'detail' }, big,
    h('div', { class: 'k', style: `color:${stateTint(n)}` }, ico(n, 14), `agent · ${stateLabel(n)}${n.since ? ` · ${ago(n.since)}` : ''}`),
    live ? nameEdit(sid, n.label) : h('div', { class: 'n' }, n.label),
    h('div', { class: 'cv-agent' },
      h('div', { class: 'main' }, front),
      h('div', { class: 'side' },
        before.length ? foldBox('agent:before', `Échanges précédents · ${before.length}`, ...before.map(say)) : null,
        foldBox('agent:details', 'Détails', h('dl', {}, ...rows.flatMap(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])), files, talkBlock(n),
          live ? h('div', { class: 'cv-acts' }, actionButton('focus', { sid }, { mount: false })) : null))))
}

function detailCard() {
  const n = selected && N.get(selected)
  if (n?.kind === 'agent') return agentCard(n)
  hidePilot()
  if (!n) {
    const k = (kind) => data.nodes.filter((x) => x.kind === kind).length
    return h('div', { class: 'cv-card' }, h('div', { class: 'k', style: 'color:var(--cv-amber)' }, 'Jarvis'),
      h('div', { class: 'n' }, 'Le système au-dessus des agents'),
      h('dl', {}, h('dt', {}, 'espaces'), h('dd', {}, String(k('space'))), h('dt', {}, 'sujets'), h('dd', {}, String(k('subject'))),
        h('dt', {}, 'cœur'), h('dd', {}, 'mémoire · radar · hush · ktlo'), h('dt', {}, 'mods · skills'), h('dd', {}, `${k('mod')} · ${k('skill')}`),
        h('dt', {}, 'outils'), h('dd', {}, String(k('tool'))), h('dt', {}, 'déclencheurs'), h('dd', {}, String(k('rule')))))
  }
  const rows = [['session', n.session !== n.label && n.session], ['espace', n.space], ['lancé par', n.how], ['état', n.state && stateLabel(n)],
    ['depuis', n.since && ago(n.since)], ['dernier passage', n.lastRun && `il y a ${ago(n.lastRun)}`], ['pid', n.pid && String(n.pid)],
    ['activité', n.kind === 'subject' && (warmth(n) >= 0.5 ? `chaude · ${Math.round(warmth(n) * 100)} %` : warmth(n) > 0.1 ? `tiède · ${Math.round(warmth(n) * 100)} %` : 'froide')],
    ['state.md', n.changed && `il y a ${ago(n.changed)}`], ['dernier ajout', n.updated && `il y a ${ago(n.updated)}`],
    ['appels', n.calls && (n.counted ? `${n.calls.total} · ${n.calls.d30} sur 30 j` : 'non compté (pas d\'appel visible)')],
    ['dernier appel', n.calls && n.counted && (n.calls.last ? `il y a ${ago(n.calls.last)}` : 'jamais')], ['chemin', n.path], ['liens', String(adj.get(n.id)?.size ?? 0)]].filter(([, v]) => v)
  return h('div', { class: 'cv-card', 'data-board-id': 'detail' },
    h('div', { class: 'k', style: `color:${stateTint(n)}` }, ico(n, 14), kindLabel(n) ?? n.kind),
    h('div', { class: 'n' }, n.label),
    n.tagline ? h('div', { class: 'tg' }, n.tagline) : null,
    n.note ? h('div', { class: 'note' }, n.note) : null,
    briefBlock(n.brief),
    n.kind === 'organ' ? organBlock(n) : n.kind === 'core' ? modulesBlock(n) : null,
    h('dl', {}, ...rows.flatMap(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])),
    n.kind === 'worker' ? h('div', { class: 'cv-acts' }, stopButton(n.id.slice(6))) : null)
}

function talkBlock(n) {
  const ms = (data.messages ?? []).filter((m) => m.from === n.id || m.to === n.id).slice(-5).reverse()
  const near = data.links.filter((l) => l.kind === 'peer' && (l.s === n.id || l.t === n.id)).length
  if (!ms.length && !near) return null
  const who = (id) => { const o = N.get(id); const b = h('a', { href: '#', class: 'cv-peer' }, o?.label ?? id.slice(6, 14)); b.onclick = (e) => { e.preventDefault(); selected = id; renderSides() }; return b }
  return h('div', { class: 'cv-talk' }, h('div', { class: 'k' }, `Échanges · ${near} voisin${near > 1 ? 's' : ''}`),
    ...ms.map((m) => h('div', { class: 'msg' }, h('span', { class: 'when' }, `${m.from === n.id ? '→' : '←'} `), who(m.from === n.id ? m.to : m.from),
      h('span', { class: 'when' }, ` · il y a ${ago(m.at)}`), h('div', { class: 'txt' }, m.text.length > 160 ? m.text.slice(0, 159) + '…' : m.text))))
}

const STOP_ARMED_MS = 4000
const STOP_DEAF_MS = 500
let stopArmed = null, stopTimer = null, stopArmedAt = 0
const stopping = new Set()
function stopButton(sid, label = 'Arrêter') {
  const close = label === 'Fermer'
  if (stopping.has(sid)) return h('button', { class: 'k-btn', disabled: true, 'data-board-id': 'action:stop' }, close ? 'Fermeture…' : 'Arrêt…')
  if (stopArmed !== sid) {
    const b = h('button', { class: 'k-btn', 'data-board-id': 'action:stop' }, label)
    b.onclick = (e) => {
      e.stopPropagation()
      stopArmed = sid
      stopArmedAt = performance.now()
      clearTimeout(stopTimer)
      stopTimer = setTimeout(() => { stopArmed = null; renderSides() }, STOP_ARMED_MS)
      renderSides()
    }
    return b
  }
  const b = actionButton('stop', { sid }, { mount: false })
  b.textContent = close ? 'Confirmer la fermeture ?' : "Confirmer l'arrêt ?"
  b.classList.add('confirm')
  const run = b.onclick
  b.onclick = async (e) => {
    e.stopPropagation()
    if (e.detail > 1 || performance.now() - stopArmedAt < STOP_DEAF_MS) return
    clearTimeout(stopTimer)
    stopArmed = null
    stopping.add(sid)
    renderSides()
    try { await run(e) } finally { stopping.delete(sid); renderSides() }
  }
  return b
}

const frames = new Map()
let slotFor = null
const boardOf = (id) => (id && N.get(id)?.board) || null
function renderSlot() {
  const n = selected && N.get(selected), bd = n?.board
  rightCol.classList.toggle('has-board', !!bd)
  if (!bd) { slotFor = null; if (zoomed && !bigable(n)) zoom(false); return }
  const kind = n.kind === 'board' ? 'board' : `${kindLabel(n) ?? n.kind} ${n.label}`
  slotIco.style.color = stateTint(n)
  morph(slotTitle, h('small', {}, kind), h('b', {}, bd.title))
  slotZoom.textContent = zoomed ? '⤡' : '⤢'
  slotZoom.title = zoomed ? 'Revenir au cerveau (Échap)' : 'En grand (double-clic sur le nœud) · Échap pour revenir'
  if (slotFor === selected) return
  slotFor = selected
  let f = frames.get(bd.id)
  if (!f) { f = h('iframe', { src: `${bd.url}${bd.url.includes('?') ? '&' : '?'}embed=1`, title: bd.title, 'data-board-id': `slot:${bd.id}` }); frames.set(bd.id, f); slotBody.append(f) }
  for (const x of frames.values()) x.classList.toggle('on', x === f)
}
slotZoom.onclick = () => zoom(!zoomed)
backPill.onclick = (e) => { e.stopPropagation(); zoom(false) }

const STRIP = 172, MINI_K = 0.5, COMPACT = 420, ZOOM_MS = 450
let savedCam = null, tweening = false, tweenId = 0, zoomP = 0
function tween() {
  const id = ++tweenId, t0 = performance.now(), L0 = innerWidth - COMPACT, L1 = STRIP
  tweening = true
  const step = (now) => {
    if (id !== tweenId) return
    zoomP = Math.min(1, Math.max(0, (L0 - center.getBoundingClientRect().right) / (L0 - L1)))
    if (now - t0 < ZOOM_MS + 80) return requestAnimationFrame(step)
    tweening = false
  }
  requestAnimationFrame(step)
}
function zoom(on) {
  if (on === zoomed) return
  if (on && !bigable(N.get(selected))) return
  const top = document.querySelector('#board > .k-top'), board = document.getElementById('board')
  zoomed = on
  if (on) {
    savedCam = { tx: cam.tx, ty: cam.ty, tk: cam.tk }
    cvEl.style.setProperty('--cl', '0px'); cvEl.style.setProperty('--cr', `${innerWidth - STRIP}px`)
    cvEl.classList.add('zoomed'); board.classList.add('zoomed')
    if (top) top.style.marginTop = `${-top.offsetHeight}px`
    cam.tx = 0; cam.ty = 0; cam.tk = MINI_K
    renderStrip()
  } else {
    cvEl.style.removeProperty('--cl'); cvEl.style.removeProperty('--cr')
    cvEl.classList.remove('zoomed'); board.classList.remove('zoomed')
    if (top) top.style.marginTop = ''
    if (document.activeElement?.tagName === 'IFRAME') document.activeElement.blur()
    window.focus()
    if (savedCam) { cam.tx = savedCam.tx; cam.ty = savedCam.ty; cam.tk = savedCam.tk }
  }
  renderSides()
  tween()
  for (const f of frames.values()) f.contentWindow?.postMessage({ cv: 'zoomed', on }, location.origin)
}

function zoomTo(id) { selected = id; renderSides() }

function renderStrip() {
  const run = data.nodes.filter((n) => n.kind === 'agent' && n.state === 'running').length
  const list = [...waitList().filter((w) => w.n.kind !== 'agent'), ...flat(roster(data.nodes, ORDER)).map((n) => ({ n, aside: n.state === 'running' ? ago(n.since) : stateLabel(n) }))]
  morph(strip,
    h('div', { class: 'run' }, h('b', {}, String(run)), ' au travail'),
    ...list.map(({ n, aside }) => {
      const el = h('div', { class: `it${n.id === selected ? ' sel' : ''}`, 'data-board-id': `strip:${n.id}` }, ico(n, 14), h('span', {}, n.label, h('small', {}, aside)))
      el.onclick = (e) => { e.stopPropagation(); if (bigable(n)) zoomTo(n.id); else { zoom(false); select(n.id, true) } }
      return el
    }))
}
strip.onclick = () => zoom(false)

addEventListener('message', (e) => {
  const m = e.data
  if (e.origin !== location.origin || !m || typeof m !== 'object' || !m.cv) return
  if (m.cv === 'unzoom') zoom(false)
  if (m.cv === 'zoom') zoom(true)
  if (m.cv === 'select' && N.get(m.id)) select(m.id, true)
  if (m.cv === 'open') {
    const n = data.nodes.find((x) => x.board?.id === m.board)
    if (n) { if (zoomed) zoomTo(n.id); else select(n.id) }
  }
})
addEventListener('resize', () => { if (zoomed) cvEl.style.setProperty('--cr', `${innerWidth - STRIP}px`) })

function renderBar() {
  const spaces = data.nodes.filter((n) => n.kind === 'space').sort((a, b) => ORDER.indexOf(a.label) - ORDER.indexOf(b.label))
  const tab = (id, label) => { const b = h('button', { class: `cv-tab${view === id ? ' on' : ''}` }, label); b.onclick = () => { view = id; localSet('cv-view', id); relayout(); renderBar(); fit() }; return b }
  const chip = (s) => {
    const b = h('button', { class: `cv-chip${hidden.has(s.label) ? ' off' : ''}`, 'data-board-id': `space:${s.label}` }, h('i', { style: `background:${SPACE_COLOR[s.label] ?? SPACE_COLOR.ailleurs}` }), s.label)
    b.onclick = () => { hidden.has(s.label) ? hidden.delete(s.label) : hidden.add(s.label); localSet('cv-hidden', JSON.stringify([...hidden])); relayout(); renderBar() }
    return b
  }
  const names = h('button', { class: `cv-chip${showNames ? '' : ' off'}` }, 'noms')
  names.onclick = () => { showNames = !showNames; renderBar() }
  const d = data.daemon ?? {}
  const help = h('button', { class: 'cv-chip', title: 'Lire le cerveau', 'data-board-id': 'help' }, '?')
  help.onclick = openHelp
  morph(bar, tab('rings', 'anneaux'), tab('links', 'liens'), h('span', { style: 'width:10px' }), ...spaces.map(chip), names, help, h('span', { class: 'cv-sep' }),
    h('span', { class: `cv-live${d.up ? '' : ' down'}` }, h('i'), d.up ? `jarvisd · #${d.seq}` : 'jarvisd muet'))
}

const fold = (x) => String(x ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
let hits = [], hitAt = 0
function renderFound() {
  const q = fold(search.value.trim())
  hits = !q ? [] : data.nodes.filter((n) => shown(n) && [n.label, n.session, n.id, kindLabel(n), n.space].some((v) => fold(v).includes(q)))
    .sort((a, b) => (fold(a.label).startsWith(q) ? 0 : 1) - (fold(b.label).startsWith(q) ? 0 : 1) || a.label.length - b.label.length).slice(0, 8)
  hitAt = Math.min(hitAt, Math.max(0, hits.length - 1))
  morph(found, ...(q && !hits.length ? [h('div', { class: 'cv-empty' }, 'Aucun nœud.')] : hits.map((n, i) => {
    const el = h('div', { class: `cv-item${i === hitAt ? ' on' : ''}`, 'data-board-id': `found:${n.id}` },
      ico(n, 12), h('span', { class: 't' }, n.label), h('span', { class: 'a' }, kindLabel(n) ?? n.kind))
    el.onclick = () => select(n.id, true)
    return el
  })))
}
search.oninput = () => { hitAt = 0; renderFound() }
search.onkeydown = (e) => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); hitAt = (hitAt + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % Math.max(1, hits.length); renderFound() }
  else if (e.key === 'Enter' && hits[hitAt]) select(hits[hitAt].id, true)
  else if (e.key === 'Escape') { search.value = ''; renderFound(); search.blur() }
}
addEventListener('keydown', (e) => { if (e.key === '/' && document.activeElement !== search) { e.preventDefault(); search.focus(); search.select() } })

function select(id, fly = false) {
  selected = id
  const n = N.get(id)
  if (n) fx.push({ kind: 'ripple', node: id, t0: performance.now(), color: stateTint(n) })
  if (fly && n) { cam.tx = -n.x; cam.ty = -n.y; cam.tk = Math.max(cam.tk, 1.6) }
  renderSides()
}

const ctx = canvas.getContext('2d')
function resize() {
  const r = center.getBoundingClientRect(), dpr = devicePixelRatio || 1
  W = r.width; H = r.height
  canvas.width = W * dpr; canvas.height = H * dpr
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  const newR = Math.max(140, Math.min(W, H - 60) / 2 - 30)
  if (Math.abs(newR - R) > 1) { R = newR; relayout() }
  if (W) draw(performance.now())
}
function fit() { cam.tx = 0; cam.ty = 0; cam.tk = 1 }
new ResizeObserver(resize).observe(center)

const size = (n) => ({ core: 16, organ: n.id === 'organ:memoire' ? 5 : 9, worker: 9.6, board: 6.5, space: 11, subject: 5, agent: 9.6, rule: 4, mod: 3, skill: 3, tool: 2.4 })[n.kind] + (n.kind === 'subject' ? warmth(n) * 5 : 0)

const warmth = (n) => n.heat ?? 0
const shown = (n) => !hidden.has(n.space) || JARVIS.includes(n.kind)

const visible = (n) => shown(n) && n.kind !== 'board'

function shape(n, r) {
  ctx.beginPath()
  if (n.kind === 'core' || service(n)) {
    for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + (i * Math.PI) / 3; ctx[i ? 'lineTo' : 'moveTo'](n.x + Math.cos(a) * r, n.y + Math.sin(a) * r) }
    ctx.closePath()
  } else if (n.kind === 'mod') ctx.rect(n.x - r, n.y - r, r * 2, r * 2)
  else if (n.kind === 'board') ctx.roundRect(n.x - r * 1.15, n.y - r, r * 2.3, r * 2, r * 0.35)
  else if (living(n)) { ctx.moveTo(n.x, n.y - r * 1.25); ctx.lineTo(n.x + r * 1.25, n.y); ctx.lineTo(n.x, n.y + r * 1.25); ctx.lineTo(n.x - r * 1.25, n.y); ctx.closePath() }
  else if (n.kind === 'rule') { ctx.moveTo(n.x, n.y - r * 1.3); ctx.lineTo(n.x + r * 1.2, n.y + r); ctx.lineTo(n.x - r * 1.2, n.y + r); ctx.closePath() }
  else ctx.arc(n.x, n.y, r, 0, Math.PI * 2)
}

function outline(n, R) {
  ctx.beginPath()
  if (n.kind === 'core' || service(n)) { for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + (i * Math.PI) / 3; ctx[i ? 'lineTo' : 'moveTo'](n.x + Math.cos(a) * R, n.y + Math.sin(a) * R) } ctx.closePath() }
  else if (living(n)) { ctx.moveTo(n.x, n.y - R); ctx.lineTo(n.x + R, n.y); ctx.lineTo(n.x, n.y + R); ctx.lineTo(n.x - R, n.y); ctx.closePath() }
  else ctx.arc(n.x, n.y, R, 0, Math.PI * 2)
}

const reach = (n, r) => (living(n) && !service(n) ? r * 1.25 : r)

function diamondArc(x, y, R, s0, len) {
  const P = [[0, -R], [R, 0], [0, R], [-R, 0]], at = (s) => { const i = Math.floor(s) % 4, f = s - Math.floor(s), a = P[i], b = P[(i + 1) % 4]; return [x + a[0] + (b[0] - a[0]) * f, y + a[1] + (b[1] - a[1]) * f] }
  ctx.beginPath(); ctx.moveTo(...at(s0))
  for (let s = Math.floor(s0) + 1; s < s0 + len; s++) ctx.lineTo(...at(s))
  ctx.lineTo(...at(s0 + len))
}

const SIGN_PATHS = Object.fromEntries(Object.entries(SIGNS).map(([k, ps]) => [k, ps.map((p) => ({ ...p, path: new Path2D(p.fill ?? p.stroke) }))]))
function drawSign(n, R, m, col) {
  const k = R / UNIT
  ctx.save(); ctx.translate(n.x, n.y); ctx.scale(k, k); ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round'
  if (m === 'ask') { ctx.font = `800 ${QM.size}px -apple-system, BlinkMacSystemFont, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText('?', 0, QM.y) }
  else for (const p of SIGN_PATHS[m] ?? []) { if (p.fill) ctx.fill(p.path); else { ctx.lineWidth = p.w; ctx.stroke(p.path) } }
  ctx.restore()
}

function frame(t) {
  requestAnimationFrame(frame)
  draw(t)
}
function draw(t) {
  if (!W) return
  syncPalette()
  if (view === 'links') for (let i = 0; i < T.forceIters; i++) forceStep()

  const sel = !zoomed && selected && N.get(selected)
  for (const n of data.nodes) {
    if (n.tx == null) continue
    const l = tweening ? 1 : zoomed ? 0.25 : T.lerp
    const sc = n === sel ? T.selGrow : 1
    n.x += (n.tx - n.x) * l; n.y += (n.ty - n.y) * l
    n.sc = (n.sc ?? 1) + (sc - (n.sc ?? 1)) * 0.14
  }
  if (tweening && savedCam) {

    const q = zoomP
    cam.k = savedCam.tk + (MINI_K - savedCam.tk) * q; cam.x = savedCam.tx * (1 - q); cam.y = savedCam.ty * (1 - q)
    cam.ox = W / 2; cam.oy = (H / 2 + 18) * (1 - q) + 122 * q; cam.la = (1 - q) ** 2
  } else {
    const ease = zoomed ? 0.2 : 0.1
    cam.x += (cam.tx - cam.x) * ease; cam.y += (cam.ty - cam.y) * ease; cam.k += (cam.tk - cam.k) * ease
    const toy = zoomed ? 122 : H / 2 + 18, tox = zoomed ? STRIP / 2 : W / 2
    cam.oy = cam.oy == null ? toy : cam.oy + (toy - cam.oy) * ease
    cam.ox = cam.ox == null ? tox : cam.ox + (tox - cam.ox) * ease
    cam.la += ((zoomed ? 0 : 1) - cam.la) * 0.2
  }

  const lw = (0.4 + 0.6 * cam.la) / cam.k, amp = 0.3 + 0.7 * cam.la, ns = 0.6 + 0.4 * cam.la

  ctx.clearRect(0, 0, W, H)
  const g = ctx.createRadialGradient(W / 2, H / 2 + 10, 0, W / 2, H / 2 + 10, Math.max(W, H) * 0.7)
  g.addColorStop(0, P.bg2); g.addColorStop(1, P.bg)
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)

  ctx.save()
  ctx.translate(cam.ox, cam.oy); ctx.scale(cam.k, cam.k); ctx.translate(cam.x, cam.y)

  if (view === 'rings') {
    ctx.lineWidth = 1 * lw
    for (const f of [0.13, 0.34, 0.56, T.agentRing, 0.88, 1.005]) { ctx.strokeStyle = hexA(P.ring, P.ringA); ctx.beginPath(); ctx.arc(0, 0, R * f, 0, Math.PI * 2); ctx.stroke() }
    const sw = (t / 9000) % (Math.PI * 2)
    const cg = ctx.createConicGradient ? ctx.createConicGradient(sw, 0, 0) : null
    if (cg) { cg.addColorStop(0, hexA(P.amber, 0.10)); cg.addColorStop(0.08, hexA(P.amber, 0)); cg.addColorStop(1, hexA(P.amber, 0)); ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(0, 0, R * 1.03, 0, Math.PI * 2); ctx.fill() }
  }

  const focus = zoomed ? null : selected ?? hover
  const peek = !zoomed && selected && hover && hover !== selected ? hover : null
  const near = focus ? new Set([focus, ...(adj.get(focus) ?? [])]) : null

  for (const l of data.links) {
    const a = N.get(l.s), b = N.get(l.t)
    if (!a || !b || !visible(a) || !visible(b)) continue
    const lit = near && near.has(a.id) && near.has(b.id)
    const tocaps = CAPS.includes(a.kind) || CAPS.includes(b.kind)
    const wide = lit && !tocaps ? T.linkLit : 1
    const litA = tocaps ? T.capsLitA : 0.9
    ctx.shadowBlur = lit && !tocaps ? P.glow : 0
    if (l.kind === 'use') {
      const f = Math.max(0, 1 - (Date.now() - l.at) / T.useFadeMs)
      if (!f && !lit) continue
      ctx.lineWidth = 1 * wide * lw; ctx.setLineDash([1.5 / cam.k, 3 / cam.k])
      ctx.strokeStyle = linkA(color(a), lit ? litA : 0.13 + 0.4 * f * f)
      ctx.shadowColor = opaque(ctx.strokeStyle)
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); glowStroke(lit && !tocaps)
      continue
    }
    if (l.kind === 'peer') {
      const f = l.at ? Math.max(0, 1 - (Date.now() - l.at) / T.useFadeMs) : 0
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, bend = 0.18
      ctx.lineWidth = T.linkW * wide * lw; ctx.setLineDash(f ? [] : [3 / cam.k, 4 / cam.k])
      ctx.strokeStyle = linkA(P.peer, lit ? 0.9 : f ? 0.2 + 0.6 * f : 0.16)
      ctx.shadowColor = opaque(ctx.strokeStyle)
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo(mx - (b.y - a.y) * bend, my + (b.x - a.x) * bend, b.x, b.y); glowStroke(lit)
      continue
    }
    if (CAPS.includes(b.kind) && !lit) continue
    ctx.lineWidth = T.linkW * wide * lw
    if (l.kind === 'live') {
      ctx.strokeStyle = linkA(stateTint(b), lit ? litA : T.linkA)
      ctx.shadowColor = opaque(ctx.strokeStyle)
      ctx.setLineDash([])
    } else {
      ctx.strokeStyle = linkA(color(b), lit ? litA : T.linkA)
      ctx.shadowColor = opaque(ctx.strokeStyle)
      ctx.setLineDash(l.kind === 'wire' ? [2 / cam.k, 3 / cam.k] : [])
    }
    ctx.beginPath()
    if (view === 'rings' && l.kind === 'tree' && a.kind !== 'core') {
      const mx = (a.x + b.x) / 2 * 0.82, my = (a.y + b.y) / 2 * 0.82
      ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo(mx, my, b.x, b.y)
    } else { ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y) }
    glowStroke(lit && !tocaps)
  }
  ctx.setLineDash([]); ctx.shadowBlur = 0; ctx.globalAlpha = 1

  for (const n of data.nodes) {
    if (!visible(n)) continue
    const r = size(n) * ns * (n.sc ?? 1), c = stateTint(n)

    const quiet = CAPS.includes(n.kind) && !(n.usedAt && Date.now() - n.usedAt < 5 * 60e3) && cam.k <= T.labelZoom && !showNames && selected !== n.id && !(near && near.has(n.id))
    ctx.globalAlpha = quiet ? T.capsAlpha : n.kind === 'subject' && n.state === 'idle' ? 0.45 + 0.55 * Math.min(1, warmth(n) * 3) : 1
    if (asks(n)) {
      const p = ((t % T.pulseMs) / T.pulseMs)
      ctx.strokeStyle = hexA(c, 1 - p); ctx.lineWidth = 2 * lw
      outline(n, reach(n, r) + (4 + p * 22) * amp); ctx.stroke()
    }
    if (n.kind === 'subject' && warmth(n) > 0.1) {
      const h = warmth(n), ms = T.beatSlowMs - (T.beatSlowMs - T.beatFastMs) * h, p = (t % ms) / ms
      const g = ctx.createRadialGradient(n.x, n.y, r, n.x, n.y, r * (1 + (0.8 + 1.4 * h) * amp))
      g.addColorStop(0, hexA(color(n), 0.12 + 0.28 * h)); g.addColorStop(1, hexA(color(n), 0))
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(n.x, n.y, r * (1 + (0.8 + 1.4 * h) * amp), 0, Math.PI * 2); ctx.fill()
      ctx.strokeStyle = hexA(color(n), (0.25 + 0.45 * h) * (1 - p)); ctx.lineWidth = 1.2 * lw
      ctx.beginPath(); ctx.arc(n.x, n.y, r + (2 + p * (6 + 12 * h)) * amp, 0, Math.PI * 2); ctx.stroke()
    }
    if (mark(n) === 'run') {
      ctx.strokeStyle = hexA(c, 0.9); ctx.lineWidth = 2 * lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'
      diamondArc(n.x, n.y, reach(n, r) + (2.5 + 2 * amp), ((t % 2510) / 2510) * 4, 1.4); ctx.stroke(); ctx.lineCap = 'butt'; ctx.lineJoin = 'miter'
    }
    if (n.kind === 'core') {
      const glow = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 4)
      glow.addColorStop(0, hexA(P.amber, 0.35)); glow.addColorStop(1, hexA(P.amber, 0))
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(n.x, n.y, r * 4, 0, Math.PI * 2); ctx.fill()
    }
    ctx.shadowColor = c; ctx.shadowBlur = living(n) || n.kind === 'core' ? 14 * amp : 0
    shape(n, r)

    if (n.kind === 'board') { ctx.fillStyle = P.bg; ctx.fill(); ctx.lineWidth = 1.6 * lw; ctx.strokeStyle = c; ctx.stroke(); ctx.save(); ctx.clip(); ctx.fillStyle = c; ctx.fillRect(n.x - r * 1.2, n.y - r, r * 2.4, r * 0.75); ctx.restore() }
    else if (n.kind === 'space') { ctx.fillStyle = P.bg; ctx.fill(); ctx.lineWidth = (n.kind === 'space' ? 2 : 1.6) * lw; ctx.strokeStyle = c; ctx.stroke() }
    else if (hollow(n) || mark(n) === 'down' || n.kind === 'skill') {
      ctx.fillStyle = P.bg; ctx.fill(); ctx.lineWidth = 1.6 * lw; ctx.strokeStyle = c; ctx.stroke()
      if (mark(n) === 'down') {
        ctx.shadowBlur = 0; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(n.x - r * 0.62, n.y + r * 0.62); ctx.lineTo(n.x + r * 0.62, n.y - r * 0.62); ctx.stroke(); ctx.lineCap = 'butt'
      } else if (!service(n) && mark(n)) { ctx.shadowBlur = 0; drawSign(n, reach(n, r), mark(n), c) }
    }
    else {
      ctx.fillStyle = n.kind === 'subject' && n.state === 'idle' ? hexA(c, 0.75) : c; ctx.fill()
      const m = mark(n)
      if (m) { ctx.shadowBlur = 0; ctx.fillStyle = P.bg; ctx.strokeStyle = P.bg }
      if (m) drawSign(n, service(n) ? r * 1.33 : reach(n, r), m, P.bg)
    }
    ctx.shadowBlur = 0
    if (selected === n.id || hover === n.id) {
      const rr = reach(n, r) + (living(n) ? 7 : 5) / Math.sqrt(cam.k)
      ctx.globalAlpha = 1; ctx.strokeStyle = selected === n.id ? P.ink : hexA(P.ink, 0.55); ctx.lineWidth = (selected === n.id ? 1.6 : 1) * lw
      outline(n, rr); ctx.stroke()
    }
  }
  ctx.globalAlpha = 1

  const now = performance.now()
  for (let i = fx.length - 1; i >= 0; i--) {
    const e = fx[i], age = now - e.t0, ms = e.ms ?? T.cometMs
    if (age < 0) continue
    if (e.kind === 'comet') {
      const pts = e.path.map((id) => N.get(id)).filter(Boolean)
      if (pts.length < 2 || age > ms) { fx.splice(i, 1); if (pts.length) fx.push({ kind: 'ripple', node: pts.at(-1).id, t0: now, color: e.color }); continue }
      const p = easeInOut(age / ms) * (pts.length - 1), k = Math.min(pts.length - 2, Math.floor(p)), f = p - k
      let x = pts[k].x + (pts[k + 1].x - pts[k].x) * f, y = pts[k].y + (pts[k + 1].y - pts[k].y) * f
      if (e.text != null) {
        const [a, b] = [N.get(e.path[0]), N.get(e.path[1])], [s, d] = a.id < b.id ? [a, b] : [b, a]
        const cx = (s.x + d.x) / 2 - (d.y - s.y) * 0.18, cy = (s.y + d.y) / 2 + (d.x - s.x) * 0.18, u = easeInOut(age / ms)
        x = (1 - u) ** 2 * a.x + 2 * (1 - u) * u * cx + u * u * b.x; y = (1 - u) ** 2 * a.y + 2 * (1 - u) * u * cy + u * u * b.y
        const fade = Math.min(1, age / 250, (ms - age) / 400), fs = 11 / Math.sqrt(cam.k)
        ctx.font = `400 ${fs}px ui-monospace, "SF Mono", Menlo, monospace`; ctx.textAlign = 'left'
        const w = ctx.measureText(e.text).width, pad = 5 / Math.sqrt(cam.k), by = y - 10 / cam.k - fs, m = ctx.getTransform()
        let bx = x + 10 / cam.k
        if (m.a * (bx + w + pad) + m.e > ctx.canvas.width) bx = x - 10 / cam.k - w
        ctx.globalAlpha = fade; ctx.fillStyle = P.bubble; ctx.strokeStyle = hexA(e.color, 0.8); ctx.lineWidth = 1 * lw
        ctx.beginPath(); ctx.roundRect(bx - pad, by - pad, w + 2 * pad, fs + 2 * pad, 4 / cam.k); ctx.fill(); ctx.stroke()
        ctx.fillStyle = P.ink; ctx.textBaseline = 'top'; ctx.fillText(e.text, bx, by); ctx.textBaseline = 'alphabetic'; ctx.globalAlpha = 1
      }
      const tail = ctx.createRadialGradient(x, y, 0, x, y, 14 / cam.k)
      tail.addColorStop(0, hexA(e.color, 0.95)); tail.addColorStop(1, hexA(e.color, 0))
      ctx.fillStyle = tail; ctx.beginPath(); ctx.arc(x, y, 14 / cam.k, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = P.ink; ctx.beginPath(); ctx.arc(x, y, 2 / cam.k, 0, Math.PI * 2); ctx.fill()
    } else {
      const n = N.get(e.node), p = age / T.rippleMs
      if (!n || p > 1) { fx.splice(i, 1); continue }
      ctx.strokeStyle = hexA(e.color, 1 - p); ctx.lineWidth = 2 * lw
      outline(n, reach(n, size(n) * ns) + p * 40 * amp); ctx.stroke()
    }
  }

  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
  ctx.globalAlpha = cam.la

  const prio = (n) => (n.id === selected || n.id === focus || n.id === peek ? 0 : n.kind === 'core' || n.kind === 'space' || n.kind === 'organ' ? 1
    : waitsOn(n) || n.state === 'down' ? 2 : n.kind === 'agent' && n.state !== 'idle' ? 3 : n.kind === 'worker' ? 4 : n.kind === 'agent' ? 5 : n.kind === 'subject' ? 6 - warmth(n) : 7)

  const boxes = data.nodes.filter((n) => visible(n) && !CAPS.includes(n.kind))
    .map((n) => { const r = size(n) * (n.sc ?? 1) + 1; return { x0: n.x - r, x1: n.x + r, y0: n.y - r, y1: n.y + r } })
  const hits = (b) => boxes.some((o) => b.x0 < o.x1 && b.x1 > o.x0 && b.y0 < o.y1 && b.y1 > o.y0)
  for (const n of cam.la > 0.03 ? [...data.nodes].sort((a, b) => prio(a) - prio(b)) : []) {
    if (!visible(n)) continue
    const always = ['core', 'space', 'subject', 'agent', 'organ', 'worker', 'board'].includes(n.kind)
    const hot = n.usedAt && Date.now() - n.usedAt < 60e3
    if (!(always || hot || showNames || cam.k > T.labelZoom || n.id === focus || n.id === peek || (near && near.has(n.id)))) continue
    const fs = ({ core: 12, space: 12, subject: 10.5, agent: 10, organ: 10.5, board: 10.5 })[n.kind] ?? 9
    ctx.font = `${n.kind === 'space' || n.kind === 'core' || (n.kind === 'subject' && warmth(n) >= 0.5) ? 600 : 400} ${fs / Math.sqrt(cam.k)}px ui-monospace, "SF Mono", Menlo, monospace`
    const r = size(n) * (n.sc ?? 1) * (living(n) ? 1.25 : 1) + (n.id === selected || n.id === hover ? 5 : 0), out = view === 'rings' && !['core', 'organ', 'space'].includes(n.kind)
    const ox = out ? Math.cos(n.ang ?? 0) * (r + 10) : 0, oy = out ? Math.sin(n.ang ?? 0) * (r + 10) : r + 11
    if (out) ctx.textAlign = Math.cos(n.ang ?? 0) > 0.3 ? 'left' : Math.cos(n.ang ?? 0) < -0.3 ? 'right' : 'center'
    else ctx.textAlign = 'center'
    const text = n.kind === 'core' ? 'JARVISD' : n.kind === 'space' ? n.label.toUpperCase() : n.kind === 'board' && n.count ? `${n.label} · ${n.count}` : n.label.length > 20 ? n.label.slice(0, 19) + '…' : n.label
    ctx.fillStyle = n.kind === 'space' ? color(n) : n.kind === 'core' ? P.amber : n.state && n.state !== 'idle' ? stateTint(n) : n.kind === 'subject' ? (warmth(n) >= 0.5 ? P.hot : warmth(n) > 0.1 ? P.warm : P.cold) : P.warm
    const w = ctx.measureText(text).width, lh = (fs + 2) / Math.sqrt(cam.k)
    const box = (dy) => { const x = n.x + ox, y = n.y + oy + dy, x0 = ctx.textAlign === 'left' ? x : ctx.textAlign === 'right' ? x - w : x - w / 2
      return { x, y, x0, x1: x0 + w, y0: y - lh / 2, y1: y + lh / 2 } }
    const spot = [0, lh, -lh].map(box).find((b) => !hits(b)) ?? (prio(n) <= 2 ? box(0) : null)
    if (!spot) continue
    boxes.push(spot)

    ctx.strokeStyle = P.bg; ctx.lineWidth = 5 / Math.sqrt(cam.k); ctx.lineJoin = 'round'; ctx.strokeText(text, spot.x, spot.y)
    ctx.fillText(text, spot.x, spot.y)
  }
  ctx.globalAlpha = 1
  ctx.restore()
  beam(t)
}

function beam(t) {
  const n = (zoomed || tweening) && selected && N.get(selected)
  if (!n?.board || !visible(n)) return
  const c = stateTint(n), sx = cam.ox + (n.x + cam.x) * cam.k, sy = cam.oy + (n.y + cam.y) * cam.k, x0 = sx + (size(n) + 7) * cam.k
  if (x0 >= W - 4) return
  const g = ctx.createLinearGradient(x0, 0, W, 0)
  g.addColorStop(0, hexA(c, zoomed ? 0.9 : 0.5)); g.addColorStop(1, hexA(c, zoomed ? 0.9 : 0.12))
  ctx.strokeStyle = g; ctx.lineWidth = zoomed ? 1.5 : 1
  ctx.setLineDash(zoomed ? [] : [3, 5]); ctx.lineDashOffset = -t / 40
  ctx.beginPath(); ctx.moveTo(x0, sy); ctx.lineTo(W, sy); ctx.stroke(); ctx.setLineDash([])
  if (zoomed) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(W - 1, sy, 3, 0, Math.PI * 2); ctx.fill() }
}
requestAnimationFrame(frame)

const easeInOut = (x) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2)

function opaque(css) { return css.startsWith('rgba') ? css.replace(/,[^,]*\)$/, ',1)') : css }
function glowStroke(lit) { const k = lit ? P.glowPasses : 1; for (let i = 0; i < k; i++) ctx.stroke() }
function linkA(hex, a) { return hexA(hex, a * P.link) }
function hexA(hex, a) { const v = parseInt(hex.slice(1), 16); return `rgba(${(v >> 16) & 255},${(v >> 8) & 255},${v & 255},${Math.max(0, Math.min(1, a))})` }

const toWorld = (ev) => { const r = canvas.getBoundingClientRect(); return [(ev.clientX - r.left - cam.ox) / cam.k - cam.x, (ev.clientY - r.top - cam.oy) / cam.k - cam.y] }
function pick(ev) {
  const [x, y] = toWorld(ev)
  let best = null, bd = Infinity
  for (const n of data.nodes) {
    if (!visible(n)) continue
    const d = Math.hypot(n.x - x, n.y - y), hit = size(n) + 6 / cam.k
    if (d < hit && d < bd) { best = n; bd = d }
  }
  return best
}
let drag = null
canvas.addEventListener('pointerdown', (ev) => { if (zoomed) return; drag = { x: ev.clientX, y: ev.clientY, cx: cam.tx, cy: cam.ty, moved: false }; canvas.setPointerCapture(ev.pointerId) })
canvas.addEventListener('pointermove', (ev) => {
  if (drag) {
    const dx = ev.clientX - drag.x, dy = ev.clientY - drag.y
    if (Math.abs(dx) + Math.abs(dy) > 3) drag.moved = true
    cam.tx = drag.cx + dx / cam.k; cam.ty = drag.cy + dy / cam.k; cam.x = cam.tx; cam.y = cam.ty
    canvas.style.cursor = 'grabbing'
    return
  }
  const n = pick(ev)
  hover = n?.id ?? null
  canvas.style.cursor = n ? 'pointer' : 'grab'
})
canvas.addEventListener('pointerup', (ev) => {
  if (zoomed) { zoom(false); return }
  const moved = drag?.moved
  drag = null; canvas.style.cursor = 'grab'
  if (moved) return
  const n = pick(ev)
  if (n) select(n.id); else if (selected) { selected = null; renderSides() }
})
canvas.addEventListener('pointerleave', () => { hover = null })

canvas.addEventListener('dblclick', (ev) => { if (zoomed) return; const n = pick(ev); if (bigable(n)) { select(n.id); zoom(true) } else fit() })
canvas.addEventListener('wheel', (ev) => { ev.preventDefault(); if (zoomed) return; cam.tk = Math.max(0.4, Math.min(5, cam.tk * Math.exp(-ev.deltaY * 0.0015))) }, { passive: false })
addEventListener('keydown', (ev) => {
  if ((ev.key !== 'j' && ev.key !== 'k') || ev.metaKey || ev.ctrlKey || /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName)) return
  const list = flat(roster(data.nodes, ORDER)), i = list.findIndex((n) => n.id === selected)
  const next = list[Math.max(0, Math.min(list.length - 1, i < 0 ? 0 : i + (ev.key === 'j' ? 1 : -1)))]
  if (next) { if (zoomed) zoomTo(next.id); else select(next.id, true) }
})
addEventListener('keydown', (ev) => { if (ev.key === 'Escape') { if (zoomed) zoom(false); else { selected = null; renderSides() } } })

renderBar()
source('brain').subscribe((d) => ingest(d))
document.getElementById('board').append(burnPanel, helpPanel)
source('burn').subscribe((d) => { burn = d; if (data) renderSides(); renderBurn() })
cmuxButton()
setInterval(() => renderSides(), 30_000)

window.__cv = {
  nodes: () => { const r = canvas.getBoundingClientRect(); return data.nodes.filter(visible).map((n) => ({ id: n.id, kind: n.kind, state: n.state, x: r.left + cam.ox + (n.x + cam.x) * cam.k, y: r.top + cam.oy + (n.y + cam.y) * cam.k })) },
  state: () => ({ hover, selected, zoomed }),
  near: (id) => [...(adj.get(id) ?? [])],
}
