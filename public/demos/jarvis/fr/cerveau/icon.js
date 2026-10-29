// Snapshot of jarvis boards/cerveau/icon.js @ 39e5c46 (comments removed, UI in French, as in Jarvis), by src/demos/jarvis/_snapshot/snapshot.mjs: do not edit.
import { service, mark, asks, hollow, living, ticket } from './marks.js'

const SVG = 'http://www.w3.org/2000/svg'
const sv = (tag, attrs = {}, ...kids) => { const e = document.createElementNS(SVG, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); e.append(...kids); return e }

export const UNIT = 12
export const ICON_PX = 32
export const DIAMOND = 'M0 -12 L12 0 L0 12 L-12 0Z'
export const HEXAGON = 'M7.79 4.5 L0 9 L-7.79 4.5 L-7.79 -4.5 L0 -9 L7.79 -4.5Z'
const ORBIT = 'M0 -15.5 L15.5 0 L0 15.5 L-15.5 0Z'

export const SIGNS = {
  run: [{ fill: 'M1.1 -5.5 L-2.7 0.5 L0.2 0.5 L-1.1 5.5 L2.9 -0.7 L0 -0.7Z' }],
  eye: [{ stroke: 'M-4.8 0 Q0 -4.6 4.8 0 Q0 4.6 -4.8 0Z', w: 1.3 }, { fill: 'M1.5 0 A1.5 1.5 0 1 1 -1.5 0 A1.5 1.5 0 1 1 1.5 0Z' }],
  done: [{ stroke: 'M-3.6 0.2 L-1 2.8 L3.6 -2.4', w: 1.9 }],
  launch: [{ fill: 'M-2.6 -4.2 L4.2 0 L-2.6 4.2Z' }],
  refine: [{ stroke: 'M-4.6 -3.8 L4.6 -3.8 L1 0.4 L1 4 L-1 4.8 L-1 0.4Z', w: 1.5 }],
  blocked: [{ stroke: 'M4.4 0 A4.4 4.4 0 1 1 -4.4 0 A4.4 4.4 0 1 1 4.4 0Z M-3.1 3.1 L3.1 -3.1', w: 1.5 }],
  down: [{ stroke: 'M-4.5 4.5 L4.5 -4.5', w: 1.6 }],
}
export const QM = { size: 11, y: 4 }

export const ICON_CSS = `
  /* the status icon: the very shape and motion of the node in the map (diamond or hexagon, waiting halo, running orbit) */
  .cv-ico { flex: none; overflow: visible; align-self: center; }
  .cv-ico.full { filter: drop-shadow(0 0 3px var(--c)); }
  .cv-ico .body { fill: var(--c); }
  .cv-ico .ring { fill: none; stroke: var(--c); stroke-width: 1.6; }
  .cv-ico .gone { opacity: .5; }
  .cv-ico .halo { fill: none; stroke: var(--c); stroke-width: 1.2; animation: cvhalo 1.6s linear infinite; }
  .cv-ico .orbit { fill: none; stroke: var(--c); stroke-width: 2; stroke-linecap: round; stroke-dasharray: 35 65; opacity: .9; animation: cvorbit 2.51s linear infinite; }
  .cv-ico .qm { font: 800 ${QM.size}px/1 -apple-system, BlinkMacSystemFont, sans-serif; }
  .cv-ico .sf { stroke: none; } .cv-ico .ss { fill: none; stroke-linecap: round; stroke-linejoin: round; }
  .cv-ico.full .sf, .cv-ico.full .qm { fill: var(--cv-bg); } .cv-ico.full .ss { stroke: var(--cv-bg); }
  .cv-ico:not(.full) .sf, .cv-ico:not(.full) .qm { fill: var(--c); } .cv-ico:not(.full) .ss { stroke: var(--c); }
  @keyframes cvhalo { from { transform: scale(1); opacity: 1; } to { transform: scale(1.6); opacity: 0; } }
  @keyframes cvorbit { to { stroke-dashoffset: -100; } }
`

const sign = (m) => m === 'ask' ? [sv('text', { class: 'qm', y: QM.y, 'text-anchor': 'middle' }, '?')]
  : (SIGNS[m] ?? []).map((p) => p.fill ? sv('path', { class: 'sf', d: p.fill }) : sv('path', { class: 'ss', d: p.stroke, 'stroke-width': p.w }))

const phase = (ms) => ({ style: `animation-delay:-${Math.round(performance.now() % ms)}ms`, 'data-opaque': '' })

export function icon(n, c, px = 16) {
  const m = mark(n), svc = service(n)
  if (living(n) || ticket(n)) {
    const shape = svc ? HEXAGON : DIAMOND, full = !hollow(n) && m !== 'down'
    return sv('svg', { class: `cv-ico${full ? ' full' : ''}`, viewBox: '-16 -16 32 32', width: ICON_PX, height: ICON_PX, style: `--c:${c}` },
      asks(n) ? sv('path', { class: 'halo', d: shape, ...phase(1600) }) : '',
      m === 'run' ? sv('path', { class: 'orbit', d: ORBIT, pathLength: 100, ...phase(2510) }) : '',
      sv('path', { class: `${full ? 'body' : 'ring'}${m === 'closed' ? ' gone' : ''}`, d: shape }),
      ...(svc && m === 'idle' ? [] : sign(m)))
  }
  const k = n.kind
  const body = k === 'skill' ? sv('circle', { class: 'ring', r: 4.2 })
    : k === 'board' ? sv('rect', { class: 'ring', x: -5.2, y: -4.5, width: 10.4, height: 9, rx: 1.6 })
      : sv('circle', { class: 'body', r: 4.2 })
  return sv('svg', { class: 'cv-ico full', viewBox: '-10 -10 20 20', width: px, height: px, style: `--c:${c}` }, body)
}
