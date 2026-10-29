// Snapshot of jarvis boards/review/board.js @ 39e5c46 (comments removed, UI in French, as in Jarvis), by src/demos/jarvis/_snapshot/snapshot.mjs: do not edit.
/* eslint-disable */
import { fmt, h, source, toast } from '../kit/kit.js'

const TONE = { none: 'cv-ok', skim: 'cv-live', careful: 'cv-amber', colleague: 'cv-ko', pending: 'cv-blue', mine: 'cv-mute' }
const FEEL = [['right', 'Niveau juste'], ['cautious', 'Trop prudent'], ['lax', 'Pas assez prudent']]
const AXIS = { blast_radius: 'impact', business_rule: 'règle métier', architecture: 'architecture', tests: 'tests', scope: 'périmètre', undeclared_decision: 'décision non déclarée', proof_coverage: 'preuves', reviewability: 'taille' }

const KIND = { test: 'Tests', lint: 'Lint et typage', screenshot: 'Capture', contract: "Contrat d'API", message: 'Message', secret: 'Secret par environnement', external_call: 'Appel réel', business_cases: 'Cas limites', timeout: 'Timeout et repli', repeat: 'Répétitions', migration: 'Migration', translations: 'Traductions', helm: 'Rendu Helm', measure: 'Mesure', other: 'Preuve' }
const ROUTINE = ['test', 'lint']

document.head.append(h('style', {}, `
/* jarvis skin (board.json "skin"): --cv-* tokens, monospace, amber accent. The page only lays out. */
#board { padding: 0 0 40px; gap: 0; }
html[data-skin] #board > .k-top { margin: 0; }
.rv-tabs { display: flex; gap: 6px; padding: 12px 18px; border-bottom: 1px solid var(--cv-line); }
.rv-grid { display: grid; grid-template-columns: minmax(260px, 340px) minmax(0, 1fr); align-items: start; }
@media (max-width: 860px) { .rv-grid { grid-template-columns: minmax(0, 1fr); } .rv-list { position: static !important; max-height: 34vh; border-right: 0 !important; } }

/* left column: the queue, drawn like the cerveau's agent list */
.rv-list { display: flex; flex-direction: column; position: sticky; top: 0; max-height: 100vh; overflow: auto; padding: 14px 10px 20px 18px; border-right: 1px solid var(--cv-line); }
.rv-repo { margin: 14px 0 4px; font: 600 10px/1 var(--cv-mono); letter-spacing: .22em; text-transform: uppercase; color: var(--cv-mute); }
.rv-repo:first-child { margin-top: 0; }
.rv-item { all: unset; box-sizing: border-box; display: grid; grid-template-columns: 8px minmax(0, 1fr); gap: 2px 10px; padding: 7px 8px; margin: 0 -8px; border-radius: 6px; cursor: pointer; color: var(--cv-ink); font: 12px/1.45 var(--cv-mono); }
.rv-item::before { content: ''; grid-row: 1 / 3; align-self: start; margin-top: 5px; width: 8px; height: 8px; transform: rotate(45deg); border-radius: 1px; background: var(--tone); }
.rv-item:hover { background: var(--cv-hover); }
.rv-item.on { background: var(--cv-hover); box-shadow: inset 2px 0 0 var(--cv-amber); }
.rv-item.dim { opacity: .5; }
.rv-item .m { font-size: 11px; color: var(--cv-mute); display: flex; flex-wrap: wrap; gap: 0 8px; justify-content: space-between; }
.rv-item .m span:first-child { color: var(--tone); }

/* right column: one decision */
.rv-grid > div:last-child { padding: 16px 22px; min-width: 0; max-width: 1100px; }
.rv-card { background: var(--cv-card); border: 1px solid var(--cv-edge); border-radius: 10px; padding: 14px 16px; margin-bottom: 12px; }
.rv-card > h3, .rv-card > summary, .rv-head h3 { margin: 0 0 10px; font: 600 10px/1 var(--cv-mono); letter-spacing: .22em; text-transform: uppercase; color: var(--cv-amber); }
.rv-card > summary { margin: 0; cursor: pointer; color: var(--cv-mute); }
.rv-card[open] > summary { margin-bottom: 10px; }
.rv-card p { margin: 6px 0; }
.rv-level { border-color: color-mix(in srgb, var(--tone) 45%, var(--cv-edge)); background: color-mix(in srgb, var(--tone) 5%, var(--cv-card)); box-shadow: inset 3px 0 0 var(--tone); }
.rv-level h2 { color: var(--tone); }
.rv-sum { font: 500 16px/1.45 var(--cv-mono); color: var(--cv-ink); margin: 0 0 10px; }
.rv-sub { font-size: 11px; color: var(--cv-soft); display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
.rv-sub b { font-weight: 600; letter-spacing: .12em; text-transform: uppercase; }
.rv-level { position: relative; padding-right: 110px; }
.rv-sub .k-btn { position: absolute; top: 12px; right: 14px; }
.rv-head { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; margin: 18px 0 10px; }
.rv-head h3 { margin: 0; color: var(--cv-mute); }
.rv-head .k-btn { margin-left: auto; }
.rv-why { font-size: 11px; color: var(--cv-soft); }
.rv-branch { color: var(--cv-amber); font-weight: 600; }
.rv-empty { padding: 40px; text-align: center; color: var(--cv-faint); }

/* proofs */
.rv-chips { display: flex; gap: 6px; flex-wrap: wrap; margin: 0 0 10px; }
.rv-chip { border-radius: 999px; padding: 3px 10px; font-size: 11px; border: 1px solid var(--cv-edge); color: var(--cv-soft); }
.rv-chip.ok { border-color: color-mix(in srgb, var(--cv-ok) 50%, transparent); color: var(--cv-ok); }
.rv-chip.ko { border-color: var(--cv-ko); color: var(--cv-ko); }
.rv-shots { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 10px; margin: 6px 0 10px; }
.rv-shots figure { margin: 0; }
.rv-shots img { width: 100%; border: 1px solid var(--cv-edge); border-radius: 6px; cursor: zoom-in; display: block; }
.rv-shots figcaption { font-size: 11px; color: var(--cv-mute); margin-top: 3px; }
.rv-proof { padding: 8px 0; border-top: 1px solid var(--cv-line); }
.rv-proof:first-child { border-top: 0; }
.rv-proof > summary { cursor: pointer; list-style: none; display: flex; gap: 10px; align-items: baseline; }
.rv-proof > summary::-webkit-details-marker { display: none; }
.rv-proof > summary::after { content: 'détail'; margin-left: auto; font-size: 11px; color: var(--cv-mute); }
.rv-proof[open] > summary::after { content: 'masquer'; }
div.rv-proof { display: flex; gap: 10px; align-items: baseline; }
.rv-kind { flex: none; min-width: 120px; font-size: 10px; letter-spacing: .08em; text-transform: uppercase; color: var(--cv-mute); }
.rv-claim { color: var(--cv-ink); }
.rv-detail { margin: 6px 0 0 130px; font-size: 11px; color: var(--cv-soft); overflow-wrap: anywhere; }
.rv-proof pre { white-space: pre-wrap; font: 11px/1.45 var(--cv-mono); max-height: 180px; overflow: auto; background: var(--cv-field); border: 1px solid var(--cv-line); padding: 6px 8px; border-radius: 6px; margin: 6px 0 0 130px; color: var(--cv-soft); }
.rv-unproven { border-color: color-mix(in srgb, var(--cv-ko) 50%, var(--cv-edge)); box-shadow: inset 3px 0 0 var(--cv-ko); }
.rv-unproven > h3 { color: var(--cv-ko); }
.rv-zoom { position: fixed; inset: 0; background: rgba(0,0,0,.85); display: grid; place-items: center; z-index: 50; cursor: zoom-out; }
.rv-zoom img { max-width: 95vw; max-height: 95vh; }

/* questions for me */
.rv-att { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 4px 12px; align-items: start; padding: 10px 0; border-top: 1px solid var(--cv-line); }
.rv-card > h3 + .rv-att { border-top: 0; padding-top: 0; }
.rv-n { background: var(--cv-amber); color: var(--cv-on-amber); border-radius: 999px; min-width: 20px; height: 20px; display: inline-grid; place-items: center; font-size: 11px; font-weight: 700; }
.rv-att .q { color: var(--cv-ink); font-weight: 600; }
.rv-att .w { color: var(--cv-soft); font-size: 11px; }
.rv-att a { cursor: pointer; font-size: 11px; }

/* decision */
.rv-bar { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
.rv-bar textarea { flex: 1 1 260px; min-height: 38px; resize: vertical; }
.rv-feel { display: inline-flex; border: 1px solid var(--cv-edge); border-radius: 999px; overflow: hidden; }
.rv-feel button { border: 0; background: transparent; color: var(--cv-soft); padding: 6px 12px; cursor: pointer; font: 11px/1 var(--cv-mono); }
.rv-feel button + button { border-left: 1px solid var(--cv-edge); }
.rv-feel button:hover { color: var(--cv-ink); background: var(--cv-hover); }
.rv-feel button.on { background: var(--cv-amber); color: var(--cv-on-amber); font-weight: 600; }
.rv-feel.ask { outline: 2px solid var(--cv-amber); outline-offset: 2px; }
.rv-ask { color: var(--cv-amber); }
.k-btn.rv-go { background: var(--cv-ok); border-color: var(--cv-ok); color: var(--cv-bg); font-weight: 700; padding: 8px 14px; }
.k-btn.rv-go:hover:not(:disabled) { background: color-mix(in srgb, var(--cv-ok) 85%, var(--cv-ink)); }
.k-btn.rv-go.armed { background: var(--cv-amber); border-color: var(--cv-amber); color: var(--cv-on-amber); }

/* files and diff */
.rv-file { border: 1px solid var(--cv-edge); border-radius: 8px; margin-bottom: 8px; overflow: hidden; background: var(--cv-card); }
.rv-file > summary { cursor: pointer; padding: 6px 10px; display: flex; gap: 10px; align-items: center; font-size: 11.5px; color: var(--cv-ink2); }
.rv-file > summary:hover { background: var(--cv-hover); }
.rv-file > summary .add { color: var(--cv-ok); } .rv-file > summary .del { color: var(--cv-ko); }
.rv-file > summary .sp { flex: 1; }
.rv-file > summary .pth small { font-size: inherit; color: var(--cv-mute); }
.rv-file > summary .k-btn { padding: 3px 8px; }
.rv-hunk { border-top: 1px solid var(--cv-line); }
.rv-hunk.hot { box-shadow: inset 3px 0 0 var(--cv-amber); }
.rv-hh { font-size: 11px; color: var(--cv-mute); padding: 4px 10px; background: var(--cv-field); cursor: pointer; display: flex; gap: 8px; }
.rv-code { font: 12px/1.5 var(--cv-mono); overflow-x: auto; }
.rv-l { display: grid; grid-template-columns: 44px 44px minmax(0, 1fr); white-space: pre; }
.rv-l span:nth-child(-n+2) { color: var(--cv-faint); text-align: right; padding-right: 8px; user-select: none; }
.rv-l.add { background: color-mix(in srgb, var(--cv-ok) 12%, transparent); }
.rv-l.del { background: color-mix(in srgb, var(--cv-ko) 12%, transparent); }
.rv-diff { min-height: 60px; border-top: 1px solid var(--cv-line); }
.rv-ex { grid-column: 2 / 4; margin-top: 6px; border: 1px solid var(--cv-edge); border-radius: 6px; overflow: hidden; cursor: pointer; }
.rv-ex .rv-l { grid-template-columns: 52px minmax(0, 1fr); padding-right: 8px; }
.rv-ex-add { background: color-mix(in srgb, var(--cv-ok) 14%, transparent); }
.rv-ex-del { background: color-mix(in srgb, var(--cv-ko) 14%, transparent); }
.rv-mark { background: color-mix(in srgb, var(--cv-amber) 45%, transparent); color: inherit; border-radius: 2px; }
.rv-note { white-space: normal; overflow-wrap: anywhere; line-height: 1.45; box-sizing: border-box; margin: 2px 12px 4px 0; padding: 6px 10px; border-left: 3px solid var(--cv-amber); background: var(--cv-amber-bg); font: 12px/1.45 var(--cv-mono); color: var(--cv-ink); }

/* nothing wider than the column: long paths wrap, excerpts and diffs scroll inside */
.rv-grid > div { min-width: 0; }
.rv-grid > div:last-child { overflow-x: clip; }
.rv-att > div { min-width: 0; }
.rv-att a { overflow-wrap: anywhere; }
.rv-ex, .rv-diff { min-width: 0; max-width: 100%; }
.rv-file > summary { min-width: 0; overflow-wrap: anywhere; }

/* narrow (the cerveau's right slot): flat sections instead of cards, everything on one column */
@media (max-width: 640px) {
  .rv-tabs { padding: 10px 14px; }
  .rv-list { padding: 10px 14px 12px; border-bottom: 1px solid var(--cv-line); }
  .rv-grid > div:last-child { padding: 12px 14px; }
  .rv-card { padding: 12px; border-radius: 8px; margin-bottom: 10px; }
  .rv-level { padding-right: 12px; }
  .rv-sum { font-size: 13px; margin-bottom: 8px; }
  .rv-sub { gap: 4px 10px; }
  .rv-sub .k-btn { position: static; margin-left: auto; }
  .rv-att { grid-template-columns: auto minmax(0, 1fr); }
  .rv-att > .k-btn { grid-column: 2; justify-self: start; padding: 3px 8px; }
  .rv-ex { grid-column: 1 / -1; }
  div.rv-proof, .rv-proof > summary { flex-wrap: wrap; gap: 2px 10px; }
  .rv-kind { min-width: 0; }
  .rv-detail, .rv-proof pre { margin-left: 0; }
  .rv-bar textarea { flex-basis: 100%; }
  .rv-file { margin-bottom: 4px; }
  .rv-file > summary { flex-wrap: nowrap; gap: 8px; font-size: 11px; padding: 5px 8px; }
  .rv-file > summary .pth { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; display: flex; }
  .rv-file > summary .pth small { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  .rv-file > summary .sp { display: none; }
  .rv-file > summary .add, .rv-file > summary .del, .rv-file > summary .rv-n { flex: none; white-space: nowrap; }
  .rv-file > summary .k-btn, .rv-head .k-btn { display: none; }
}

/* one agent (?session=): its commit alone */
.rv-one .rv-tabs, .rv-one .rv-list { display: none; }
.rv-one .rv-grid { grid-template-columns: minmax(0, 1fr); }

/* cerveau type: one size, one weight, no white — frames barely there */
.rv-grid b, .rv-tab-body b, .rv-grid strong { font-weight: 500; color: var(--cv-ink); }
.rv-card { background: transparent; border-color: var(--cv-line); }
.rv-level { background: transparent; border-color: var(--cv-line); box-shadow: inset 2px 0 0 var(--tone); }
.rv-unproven { border-color: var(--cv-line); box-shadow: inset 2px 0 0 var(--cv-ko); }
.rv-sum { font: 400 13px/1.55 var(--cv-mono); }
.rv-att .q { font-weight: 400; }
.rv-claim { color: var(--cv-ink2); }
.rv-file, .rv-ex { border-color: var(--cv-line); background: transparent; }
.rv-chip { border-color: var(--cv-line); }
.rv-item { font-size: 12px; }

/* confiance, leçons */
.rv-tab-body { padding: 16px 22px; max-width: 1100px; }
.rv-table { width: 100%; border-collapse: collapse; }
.rv-table th { font: 600 10px var(--cv-mono); letter-spacing: .12em; text-transform: uppercase; color: var(--cv-mute); }
.rv-table th, .rv-table td { text-align: left; padding: 7px 8px; border-bottom: 1px solid var(--cv-line); vertical-align: top; }
.rv-table td.num { text-align: right; font-variant-numeric: tabular-nums; }
.rv-pill { display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 11px; color: var(--tone); border: 1px solid color-mix(in srgb, var(--tone) 55%, transparent); white-space: nowrap; }
`))

const show = (...kids) => view.replaceChildren(h('div', { class: 'rv-tab-body' }, ...kids.filter(Boolean)))
const tone = (level) => ({ '--tone': `var(--${TONE[level] || 'cv-mute'})` })
const pill = (level, label) => h('span', { class: 'rv-pill', style: tone(level) }, label)

async function act(name, params) {
  const r = await fetch('_api/action', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name, params, confirmed: true }) })
  const d = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(d.error || `HTTP ${r.status}`)
  if (!d.ok) throw new Error(d.output || `échec (${d.code})`)
  return d.output || ''
}

const session = new URLSearchParams(location.search).get('session')
const root = document.getElementById('board')
if (session) root.classList.add('rv-one')
const tabs = root.appendChild(h('div', { class: 'rv-tabs cv-pills' }))
const view = root.appendChild(h('div'))
let tab = 'review'
let current = null
let openedAt = 0
let feel = 'unset'
let opened = false
let seen = null

const queue = source('queue')
const conf = source('confidence')
const lessons = source('lessons')

function fromHash() {
  const m = location.hash.match(/^#([\w.-]+):([0-9a-f]{7,40})$/)
  return m ? { repo: m[1], sha: m[2].slice(0, 10) } : null
}

function select(row) {
  current = row ? { repo: row.repo, sha: row.sha } : null
  openedAt = Date.now()
  feel = 'unset'
  opened = false
  if (row) history.replaceState(null, '', `#${row.repo}:${row.sha}`)
  render()
}

const reviewable = (rows) => rows.filter((r) => r.level !== 'mine' && (!session || r.session === session))

function renderTabs() {
  const n = reviewable(queue.rows || []).filter((r) => r.state === 'à revoir').length
  tabs.replaceChildren(...[['review', `Revue${n ? ` (${n})` : ''}`], ['confiance', 'Confiance'], ['lecons', 'Leçons']].map(([id, label]) =>
    h('button', { class: `cv-pill${tab === id ? ' on' : ''}`, onclick: () => { tab = id; grid = null; render() } }, label)))
  document.title = n ? `(${n}) Revue des commits` : 'Revue des commits'
}

function render() {
  renderTabs()
  if (tab === 'review') return renderReview()
  if (tab === 'confiance') return renderConfidence()
  return renderLessons()
}

let grid = null
let detailKey = null
const keyOfCurrent = () => (current ? `${current.repo}:${current.sha}` : '')

function renderReview() {
  const rows = session ? reviewable(queue.rows || []) : queue.rows || []
  const items = reviewable(rows)
  if (!current) {

    const wanted = session ? null : fromHash()
    const first = wanted || items.find((r) => r.state === 'à revoir' && r.canValidate) || items[0]
    if (first) { current = { repo: first.repo, sha: first.sha.slice(0, 10) }; openedAt = Date.now() }
  }
  if (!grid || !view.contains(grid)) {
    grid = h('div', { class: 'rv-grid' }, h('div', { class: 'rv-list' }), h('div'))
    view.replaceChildren(grid)
    detailKey = null
  }
  const [list, detail] = grid.children
  list.replaceChildren()
  let repo = null
  for (const r of rows) {
    if (r.repo !== repo) { repo = r.repo; list.append(h('div', { class: 'rv-repo' }, repo)) }
    const on = current && current.repo === r.repo && current.sha === r.sha
    list.append(h('button', { class: `rv-item${on ? ' on' : ''}${r.level === 'mine' ? ' dim' : ''}`, style: tone(r.level), onclick: () => select(r) },
      h('div', {}, r.message),
      h('div', { class: 'm' }, h('span', {}, `${r.label}${r.attention ? ` · ${r.attention} point(s)` : ''}`), h('span', {}, r.state))))
  }
  if (!rows.length) list.append(h('div', { class: 'rv-empty' }, 'Aucun commit en attente.'))

  if (detailKey === keyOfCurrent()) return
  detailKey = keyOfCurrent()
  if (!current) return detail.replaceChildren(h('div', { class: 'rv-empty' }, session ? 'Rien à revoir pour cet agent.' : 'Rien à revoir.'))
  detail.replaceChildren(h('div', { class: 'rv-empty' }, 'Chargement…'))
  const src = source('commit', { repo: current.repo, sha: current.sha })
  const want = detailKey
  const off = src.subscribe((d) => {
    if (keyOfCurrent() !== want) return off()
    if (src.meta.error) return detail.replaceChildren(h('div', { class: 'rv-empty' }, src.meta.error.stderr || 'erreur'))
    if (d && d.repo && !detail.querySelector('textarea')?.value) detail.replaceChildren(commitView(d, src))
  })
  if (src.rows) src.load(true)
}

function attentionItem(a, i, d) {
  return h('div', { class: 'rv-att' },
    h('span', { class: 'rv-n' }, String(i + 1)),
    h('div', {}, h('div', { class: 'q' }, a.question), a.why ? h('div', { class: 'w' }, a.why) : null,
      a.agent_choice ? h('div', { class: 'w' }, `Choix de l'agent : ${a.agent_choice}`) : null,
      a.file ? h('a', { onclick: () => revealAttention(i, d) }, `${a.file}${a.line ? `:${a.line}` : ''}`) : null),
    a.file ? h('button', { class: 'k-btn', onclick: () => { opened = true; run('openFile', { repo: d.repo, sha: d.sha, file: a.file }) } }, 'IDE') : h('span'),
    excerptNode(a, i, d))
}

const gutter = (l) => `${l.t === ' ' ? ' ' : l.t} ${l.n ?? l.o}`

function excerptNode(a, i, d) {
  const ex = a.excerpt
  if (!ex?.lines.length) return null
  const plain = ex.lines.map((l) => h('div', { class: `rv-l ${l.t === '+' ? 'add' : l.t === '-' ? 'del' : ''}` }, h('span', {}, gutter(l)),
    h('span', {}, ...(l.mark ? [l.text.slice(0, l.mark[0]), h('mark', { class: 'rv-mark' }, l.text.slice(...l.mark)), l.text.slice(l.mark[1])] : [l.text]))))
  const box = h('div', { class: 'rv-code' }, ...plain)
  const node = h('div', { class: 'rv-ex', title: 'Voir dans le diff', onclick: () => revealAttention(i, d) },
    ex.anchored === false ? h('div', { class: 'rv-hh' }, 'Passage cité par le juge introuvable : ligne indiquée.') : null, box)
  loadMonaco().then((monaco) => mountExcerpt(monaco, box, ex.lines, langOf(a.file))).catch(() => {})
  return node
}

let minis = []

function mountExcerpt(monaco, box, lines, lang) {
  if (!box.isConnected) return
  monaco.editor.setTheme(jarvisTheme(monaco))
  box.replaceChildren()
  box.style.height = `${lines.length * 19 + 8}px`
  const model = monaco.editor.createModel(lines.map((l) => l.text).join('\n'), lang)
  const editor = monaco.editor.create(box, {
    model, readOnly: true, domReadOnly: true, automaticLayout: true, minimap: { enabled: false }, scrollBeyondLastLine: false, renderOverviewRuler: false,
    overviewRulerLanes: 0, fontSize: 12.5, lineHeight: 19, padding: { top: 4 }, folding: false, glyphMargin: false, contextmenu: false, renderLineHighlight: 'none',
    stickyScroll: { enabled: false }, scrollbar: { vertical: 'hidden', handleMouseWheel: false, horizontalScrollbarSize: 6 }, matchBrackets: 'never', occurrencesHighlight: 'off',
    selectionHighlight: false, guides: { indentation: false }, lineNumbers: (k) => gutter(lines[k - 1]), lineNumbersMinChars: 6, lineDecorationsWidth: 6,
  })
  editor.createDecorationsCollection(lines.flatMap((l, k) => [
    l.t !== ' ' ? { range: new monaco.Range(k + 1, 1, k + 1, 1), options: { isWholeLine: true, className: l.t === '+' ? 'rv-ex-add' : 'rv-ex-del' } } : null,
    l.mark ? { range: new monaco.Range(k + 1, l.mark[0] + 1, k + 1, l.mark[1] + 1), options: { inlineClassName: 'rv-mark' } } : null,
  ]).filter(Boolean))
  minis.push({ editor, model })
}

async function run(name, params, quiet = false) {
  try { const out = await act(name, params); if (!quiet) toast(out.split('\n').at(-1) || 'ok', 'good', 2500); return true } catch (e) { toast(e.message, 'critical', 12000); return false }
}

function zoom(src) {
  const z = h('div', { class: 'rv-zoom', onclick: () => z.remove() }, h('img', { src }))
  document.body.append(z)
}

function proofsView(d) {
  const list = d.proofList || []
  const routine = list.filter((p) => ROUTINE.includes(p.kind))
  const shots = list.filter((p) => p.img)
  const lost = list.filter((p) => p.kind === 'screenshot' && !p.img)

  const isRun = (p) => p.run ?? !p.text
  const runs = list.filter((p) => !ROUTINE.includes(p.kind) && p.kind !== 'screenshot' && !p.img && isRun(p))
  const others = list.filter((p) => !ROUTINE.includes(p.kind) && p.kind !== 'screenshot' && !p.img && !isRun(p))
  const chips = ROUTINE.map((k) => {
    const of = routine.filter((p) => p.kind === k)
    if (!of.length) return null
    const ok = of.at(-1).ok
    return h('span', { class: `rv-chip ${ok ? 'ok' : 'ko'}`, title: of.map((p) => p.label).join('\n') }, `${KIND[k]} ${ok ? '✓' : '✗'}`)
  })
  const rounds = d.rounds > 1 || (d.demanded || []).length
    ? h('p', { class: 'rv-why' }, `Le juge a obtenu ces preuves de l'agent en ${d.rounds} tour(s), sans toi.`) : null
  if (!list.length && !rounds) return h('div', { class: 'rv-card' }, h('h3', { style: { margin: 0 } }, 'Preuves'), h('p', { class: 'rv-why' }, 'Aucune preuve attachée.'))
  return h('div', { class: 'rv-card' },
    h('h3', { style: { margin: '0 0 6px' } }, 'Preuves'),
    h('div', { class: 'rv-chips' }, ...chips, lost.length ? h('span', { class: 'rv-chip', title: 'Capturées dans la session, image non conservée' }, `${lost.length} capture(s) vue(s) par le juge`) : null,
      runs.length ? h('span', { class: 'rv-chip', title: runs.map((p) => p.label).join('\n') }, `${runs.length} mesure(s) en session`) : null),
    shots.length ? h('div', { class: 'rv-shots' }, ...shots.map((p) => h('figure', {}, h('img', { src: p.img, alt: p.label, onclick: () => zoom(p.img) }), h('figcaption', {}, p.label)))) : null,

    others.length ? h('div', {}, ...others.map((p) => {
      const line = [h('span', { class: 'rv-kind' }, `${KIND[p.kind] || p.kind}${p.ok ? '' : ' ✗'}`), h('span', { class: 'rv-claim' }, p.label)]
      if (!p.text && !p.tail) return h('div', { class: 'rv-proof' }, ...line)
      return h('details', { class: 'rv-proof', open: !p.ok }, h('summary', {}, ...line),
        p.text ? h('p', { class: 'rv-detail' }, p.text) : null, p.tail ? h('pre', {}, p.tail) : null)
    })) : null,
    rounds)
}

function commitView(d, src) {
  const secs = () => String(Math.round((Date.now() - openedAt) / 1000))
  const questions = d.attention.length
  const head = h('div', { class: 'rv-card rv-level', style: tone(d.level) },
    h('p', { class: 'rv-sum' }, d.summary || d.message),
    h('div', { class: 'rv-sub' },
      h('b', { style: { color: 'var(--tone)' } }, d.label),
      h('span', {}, d.level === 'agent' ? "l'agent apporte encore des preuves" : questions ? `${questions} question(s) pour toi` : 'rien pour toi'),
      h('code', {}, `${d.repo} ${d.sha}`), d.branch ? h('code', { class: offTrunk(d) ? 'rv-branch' : '' }, `→ ${d.branch}`) : null, h('span', {}, d.message),
      h('button', { class: 'k-btn', onclick: () => { opened = true; run('openIdea', { repo: d.repo, sha: d.sha }) } }, 'IDE')))

  const unproven = (d.unproven || []).length
    ? h('div', { class: 'rv-card rv-unproven' }, h('h3', { style: { margin: '0 0 6px' } }, "Ce que l'agent n'a pas prouvé"),
      ...d.unproven.map((x) => h('p', {}, h('b', {}, `${KIND[x.proof] || x.proof} : `), x.what)))
    : null

  const att = questions
    ? h('div', { class: 'rv-card' }, h('h3', { style: { margin: '0 0 6px' } }, 'Questions pour toi'), ...d.attention.map((a, i) => attentionItem(a, i, d)))
    : null

  const why = d.whyLevel || (d.reasons || []).length || d.decisions.length
    ? h('details', { class: 'rv-card' }, h('summary', {}, 'Pourquoi ce niveau, décisions de l\'agent'),
      d.whyLevel ? h('p', {}, d.whyLevel) : null,
      ...(d.reasons || []).map((r) => h('p', { class: 'rv-why' }, `↑ ${r.why}`)),
      ...d.decisions.map((x) => h('p', {}, h('b', {}, x.choice), x.alternative ? ` plutôt que ${x.alternative}` : '', h('br'), h('span', { class: 'rv-why' }, `${x.why || ''} ${x.file ? `— ${x.file}${x.line ? `:${x.line}` : ''}` : ''}`))))
    : null

  const actions = d.pushed ? h('div', { class: 'rv-card' }, 'Déjà poussé.') : d.level === 'agent' ? h('div', { class: 'rv-card' }, "Chez l'agent : la page revient quand le juge n'a plus rien à lui demander.") : decisionBar(d, secs, src)
  disposeEditors()
  const filesHead = h('div', { class: 'rv-head', style: { marginTop: '6px' } }, h('h3', { style: { margin: 0 } }, `${d.files.length} fichier(s)`), layoutToggle())
  return h('div', {}, head, unproven, att, proofsView(d), actions, why, filesHead, h('div', {}, ...d.files.map((f) => fileView(f, d))))
}

const FAST_SECS = 10
const SLOW_SECS = 180
const RANKS = { none: 0, skim: 1, careful: 2, colleague: 3 }

function divergence(d, secs) {
  const s = Number(secs)
  const read = opened || d.opened
  if (RANKS[d.level] >= RANKS.careful && s < FAST_SECS && !read) return `Validé en ${s} s sans rien ouvrir : « ${d.label} » était-il trop prudent ?`
  if (d.level === 'none' && (s > SLOW_SECS || read)) return `${read ? 'Fichiers ouverts' : `${Math.round(s / 60)} min de lecture`} sur un « ${d.label} » : le niveau était-il juste ?`
  return null
}

const offTrunk = (d) => !!d.branch && !['main', 'master'].includes(d.branch)

function decisionBar(d, secs, src) {
  if (d.level === 'pending') return h('div', { class: 'rv-card' }, 'Le juge est en train de lire ce commit…')
  const feelBox = h('div', { class: 'rv-feel', title: 'Ce que tu penses du niveau proposé (demandé seulement si le temps passé le contredit)' })
  const ask = h('p', { class: 'rv-why rv-ask', hidden: true })
  const drawFeel = () => feelBox.replaceChildren(...FEEL.map(([k, label]) => h('button', { class: feel === k ? 'on' : '', onclick: () => { feel = feel === k ? 'unset' : k; feelBox.classList.remove('ask'); drawFeel() } }, label)))
  drawFeel()
  const idle = d.branch ? `Valider et pousser sur ${d.branch}` : 'Valider et pousser'
  const go = h('button', { class: 'k-btn rv-go' }, idle)
  let armed = false
  go.disabled = !d.canValidate
  go.title = d.canValidate ? '' : `Revois d'abord ${d.blockedBy}`
  go.onclick = async () => {
    const question = feel === 'unset' ? divergence(d, secs()) : null
    if (question) { ask.textContent = question; ask.hidden = false; feelBox.classList.add('ask'); return }
    if (!armed) { armed = true; go.classList.add('armed'); go.textContent = `Pousser ${d.carries.length + 1} commit(s) sur ${d.repo} ${d.branch || ''} — confirmer`; setTimeout(() => { armed = false; go.classList.remove('armed'); go.textContent = idle }, 5000); return }
    go.disabled = true
    go.textContent = 'Push…'
    if (await run('validate', { repo: d.repo, sha: d.sha, feel, secs: secs() })) next()
    else { go.disabled = false; go.textContent = idle; armed = false; go.classList.remove('armed') }
  }
  const comment = h('textarea', { placeholder: 'À reprendre : ce que l\'agent doit corriger (envoyé à sa session)' })
  const back = h('button', { class: 'k-btn' }, 'À reprendre')
  back.onclick = async () => {
    const text = comment.value.trim()
    if (!text) { comment.focus(); return toast('Dis à l\'agent quoi reprendre.', 'warning', 3000) }
    back.disabled = true
    if (await run('rework', { repo: d.repo, sha: d.sha, comment: text, feel, secs: secs() })) next()
    else back.disabled = false
  }
  const carries = d.carries.length && d.canValidate
    ? h('p', { class: 'rv-why' }, `Pousse aussi : ${d.carries.map((c) => `${c.sha} « ${c.message} » (${c.state})`).join(' · ')}`)
    : null
  const review = d.review ? h('p', { class: 'rv-why' }, `Déjà ${d.review.decision === 'rework' ? `renvoyé : « ${d.review.comment} »` : 'validé'}`) : null
  const branch = offTrunk(d) ? h('p', { class: 'rv-why rv-branch' }, `Ce commit part sur la branche ${d.branch}, pas sur main${d.pr ? ' : à toi d\'ouvrir la PR' : ''}.`) : null
  const blocked = d.canValidate ? null : h('p', { class: 'rv-why' }, `Valide d'abord les commits plus anciens de ${d.repo} : ${d.blockedBy}`)
  return h('div', { class: 'rv-card' }, h('div', { class: 'rv-bar' }, go, feelBox), branch, ask, carries, blocked, review, h('div', { class: 'rv-bar', style: { marginTop: '10px' } }, comment, back))
}

function next() {
  current = null
  history.replaceState(null, '', location.pathname)
  queue.load(true)
  conf.load(true)
}

const MONACO = 'https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min'
let monacoReady = null
function loadMonaco() {
  if (monacoReady) return monacoReady
  monacoReady = new Promise((resolve, reject) => {

    window.MonacoEnvironment = { getWorkerUrl: () => `data:text/javascript;charset=utf-8,${encodeURIComponent(`self.MonacoEnvironment={baseUrl:'${MONACO}/'};importScripts('${MONACO}/vs/base/worker/workerMain.js');`)}` }
    const s = document.createElement('script')
    s.src = `${MONACO}/vs/loader.js`
    s.onload = () => { window.require.config({ paths: { vs: `${MONACO}/vs` } }); window.require(['vs/editor/editor.main'], () => resolve(window.monaco), reject) }
    s.onerror = () => reject(new Error('Monaco injoignable (CDN)'))
    document.head.append(s)
  })
  return monacoReady
}

const LANG = { ts: 'typescript', tsx: 'typescript', mts: 'typescript', cts: 'typescript', js: 'javascript', jsx: 'javascript', mjs: 'javascript', cjs: 'javascript', json: 'json', md: 'markdown', kt: 'kotlin', kts: 'kotlin', java: 'java', yml: 'yaml', yaml: 'yaml', css: 'css', scss: 'scss', html: 'html', sql: 'sql', sh: 'shell', bash: 'shell', zsh: 'shell', py: 'python', go: 'go', properties: 'ini', toml: 'ini', xml: 'xml', svg: 'xml', graphql: 'graphql', dockerfile: 'dockerfile', swift: 'swift', rb: 'ruby' }
const langOf = (path) => { const base = path.split('/').at(-1).toLowerCase(); return base === 'dockerfile' ? 'dockerfile' : LANG[base.split('.').at(-1)] || 'plaintext' }
const isDark = () => (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark'

function jarvisTheme(monaco) {
  const cs = getComputedStyle(document.documentElement)
  const v = (k) => cs.getPropertyValue(k).trim()
  const name = isDark() ? 'jarvis-dark' : 'jarvis-light'
  monaco.editor.defineTheme(name, { base: isDark() ? 'vs-dark' : 'vs', inherit: true, rules: [], colors: {
    'editor.background': v('--cv-card'), 'editorGutter.background': v('--cv-card'), 'editorLineNumber.foreground': v('--cv-faint'),
    'editor.foreground': v('--cv-ink2'), 'diffEditor.insertedLineBackground': `${v('--cv-ok')}1c`, 'diffEditor.removedLineBackground': `${v('--cv-ko')}1c`,
    'diffEditor.insertedTextBackground': `${v('--cv-ok')}33`, 'diffEditor.removedTextBackground': `${v('--cv-ko')}33`, 'scrollbarSlider.background': `${v('--cv-faint')}55`,
  } })
  return name
}
new MutationObserver(() => window.monaco && window.monaco.editor.setTheme(jarvisTheme(window.monaco))).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

const narrow = () => matchMedia('(max-width: 640px)').matches
const LAYOUT_KEY = 'review-diff-layout'
let sideBySide = (() => { try { return localStorage.getItem(LAYOUT_KEY) !== 'inline' } catch { return true } })()
let mounted = []

function disposeEditors() {
  for (const m of mounted) { m.editor.dispose(); for (const x of m.models) x.dispose() }
  mounted = []
  for (const m of minis) { m.editor.dispose(); m.model.dispose() }
  minis = []
}

function layoutToggle() {
  const b = h('button', { class: 'k-btn' })
  const draw = () => { b.textContent = sideBySide ? 'Une colonne' : 'Côte à côte' }
  b.onclick = () => {
    sideBySide = !sideBySide
    try { localStorage.setItem(LAYOUT_KEY, sideBySide ? 'side' : 'inline') } catch {}
    for (const m of mounted) m.editor.updateOptions({ renderSideBySide: sideBySide })
    draw()
  }
  draw()
  return b
}

function noteNode(d, i) {
  return h('div', { class: 'rv-note', id: `att-${i}` }, h('b', {}, `${i + 1}. `), d.attention[i].question)
}

async function mountDiff(f, d, box) {
  if (box.dataset.mounted) return mounted.find((m) => m.file === f)
  box.dataset.mounted = '1'
  let monaco
  try { monaco = await loadMonaco() } catch (e) { box.replaceChildren(h('div', { class: 'rv-hh' }, `${e.message} : ouvre le fichier dans l'IDE`)); return null }
  monaco.editor.setTheme(jarvisTheme(monaco))
  box.replaceChildren()
  const lang = langOf(f.path)
  const models = [monaco.editor.createModel(f.before ?? '', lang), monaco.editor.createModel(f.after ?? '', lang)]
  const editor = monaco.editor.createDiffEditor(box, {
    readOnly: true, originalEditable: false, automaticLayout: true, renderSideBySide: sideBySide, useInlineViewWhenSpaceIsLimited: true, renderSideBySideInlineBreakpoint: 900,
    hideUnchangedRegions: { enabled: true, contextLineCount: 4, minimumLineCount: 6, revealLineCount: 20 },
    minimap: { enabled: false }, scrollBeyondLastLine: false, renderOverviewRuler: false, fontSize: 12.5, lineHeight: 19,
    scrollbar: { vertical: 'hidden', alwaysConsumeMouseWheel: false, horizontalScrollbarSize: 8 },
    stickyScroll: { enabled: false }, folding: false, glyphMargin: false, contextmenu: false, renderIndicators: true, diffAlgorithm: 'advanced',
  })
  editor.setModel({ original: models[0], modified: models[1] })
  const m = { editor, models, file: f }
  mounted.push(m)
  const mod = editor.getModifiedEditor()
  const orig = editor.getOriginalEditor()

  const fit = () => { box.style.height = `${Math.max(mod.getContentHeight(), orig.getContentHeight()) + 10}px` }
  mod.onDidContentSizeChange(fit)
  orig.onDidContentSizeChange(fit)
  let zoned = false
  editor.onDidUpdateDiff(() => {
    if (zoned) return
    zoned = true

    const width = () => `${Math.max(200, mod.getLayoutInfo().contentWidth - 24)}px`
    const nodes = []
    mod.onDidLayoutChange(() => { for (const n of nodes) n.style.width = width() })
    mod.changeViewZones((acc) => {
      for (const i of f.attention) {
        const a = d.attention[i]
        const perLine = Math.max(30, Math.floor((mod.getLayoutInfo().contentWidth - 30) / 7))
        const lines = Math.ceil((String(a.question).length + 4) / perLine) + 1
        const node = noteNode(d, i)
        node.style.width = width()
        nodes.push(node)
        acc.addZone({ afterLineNumber: Math.min(Math.max(1, Number(a.line) || 1), models[1].getLineCount()), heightInLines: lines, domNode: node })
      }
    })

    const marks = { mod: [], orig: [] }
    for (const i of f.attention) {
      for (const l of d.attention[i].excerpt?.lines || []) {
        if (!l.mark) continue
        const [side, n] = l.t === '-' ? ['orig', l.o] : ['mod', l.n]
        marks[side].push({ range: new monaco.Range(n, l.mark[0] + 1, n, l.mark[1] + 1), options: { inlineClassName: 'rv-mark' } })
      }
    }
    mod.createDecorationsCollection(marks.mod)
    orig.createDecorationsCollection(marks.orig)
    fit()
  })
  fit()
  return m
}

function fileView(f, d) {
  const hot = f.attention.length > 0
  const small = d.files.reduce((s, x) => s + x.add + x.del, 0) <= 150
  const box = h('div', { class: 'rv-diff' }, h('div', { class: 'rv-hh' }, 'Chargement du diff…'))
  const el = h('details', { class: 'rv-file', 'data-path': f.path, open: !narrow() && (hot || small || (d.attention.length === 0 && d.files.length <= 3)) ? true : null },
    h('summary', {}, h('span', {}, f.status === 'added' ? '＋' : f.status === 'deleted' ? '－' : f.status === 'renamed' ? '→' : '·'), h('span', { class: 'pth', title: f.path }, f.from && f.from !== f.path ? `${f.from} → ${f.path}` : [h('small', {}, f.path.slice(0, f.path.lastIndexOf('/') + 1)), f.path.slice(f.path.lastIndexOf('/') + 1)]),
      hot ? h('span', { class: 'rv-n' }, String(f.attention.length)) : null, h('span', { class: 'sp' }), h('span', { class: 'add' }, `+${f.add}`), h('span', { class: 'del' }, `−${f.del}`),
      h('button', { class: 'k-btn', onclick: (e) => { e.preventDefault(); opened = true; run('openFile', { repo: d.repo, sha: d.sha, file: f.path }) } }, 'IDE')),
    f.binary ? h('div', { class: 'rv-hh' }, 'Fichier binaire.') : f.tooBig ? h('div', { class: 'rv-hh' }, 'Trop gros pour la page : ouvre-le dans l\'IDE.') : box)
  if (!f.binary && !f.tooBig) {
    const mount = () => mountDiff(f, d, box)
    el.addEventListener('toggle', () => { if (el.open) mount() })
    if (el.open) queueMicrotask(mount)
    el.mount = mount
  }
  return el
}

async function revealAttention(i, d) {
  const a = d.attention[i]
  const el = [...document.querySelectorAll('.rv-file')].find((x) => x.dataset.path === a.file || x.dataset.path.endsWith(`/${a.file}`))
  if (!el) return
  el.open = true
  const m = await el.mount?.()
  if (!m) return el.scrollIntoView({ behavior: 'smooth' })
  await new Promise((r) => setTimeout(r, 150))
  const mod = m.editor.getModifiedEditor()
  const top = el.querySelector('.rv-diff').getBoundingClientRect().top + scrollY + mod.getTopForLineNumber(Number(a.line) || 1)
  scrollTo({ top: top - innerHeight / 3, behavior: 'smooth' })
}

function renderConfidence() {
  const rows = conf.rows || []
  const proposals = rows.filter((r) => /push auto/.test(r.proposal))
  show(
    h('div', { class: 'rv-card' }, h('p', { style: { margin: 0 } },
      'Par repo et par niveau donné par le juge, sur les 50 derniers commits revus. ', h('b', {}, 'Raté'), ' : le juge demandait moins d\'attention qu\'il n\'en fallait (tu as renvoyé le commit, cliqué « pas assez prudent », ou il a été corrigé, reverté ou cassé en CI dans les 7 jours après le push).')),
    proposals.length ? h('div', { class: 'rv-card rv-level', style: tone('none') }, h('h2', {}, 'Propositions'), ...proposals.map((p) => h('p', {}, `${p.proposal} : ${p.n} commits sans raté. À activer dans le mod si tu le veux.`))) : null,
    rows.length ? h('table', { class: 'rv-table' },
      h('tr', {}, ...['Repo', 'Niveau du juge', 'Commits', 'Accord', 'Ratés', 'Trop prudent', 'En observation', 'Dernier raté', ''].map((t) => h('th', {}, t))),
      ...rows.map((r) => h('tr', {}, h('td', {}, r.repo), h('td', {}, pill(r.level, r.label)), h('td', { class: 'num' }, r.n), h('td', { class: 'num' }, `${r.agree} %`),
        h('td', { class: 'num', style: r.missed ? { color: 'var(--critical)', fontWeight: 700 } : null }, r.missed), h('td', { class: 'num' }, r.cautious), h('td', { class: 'num' }, r.pending),
        h('td', { class: 'rv-why' }, r.lastMiss), h('td', { class: 'rv-why' }, r.proposal))))
      : h('div', { class: 'rv-empty' }, 'Pas encore de revue notée.'))
}

function renderLessons() {
  const rows = lessons.rows || []
  const active = rows.filter((l) => l.status === 'active')
  const proposed = rows.filter((l) => l.status === 'proposed')
  const line = (l, buttons) => h('div', { class: 'rv-att' }, pill(l.scope === 'global' ? 'skim' : 'none', l.scope),
    h('div', {}, h('div', { class: 'q' }, l.text), h('div', { class: 'w' }, [l.effect, l.examples?.length ? `exemples : ${l.examples.join(', ')}` : '', l.approvedAt ? `adoptée ${fmt.date(l.approvedAt)}` : ''].filter(Boolean).join(' · '))),
    h('div', { class: 'rv-bar' }, ...buttons))
  const btn = (label, name, id) => h('button', { class: 'k-btn', onclick: async () => { if (await run(name, { id })) lessons.load(true) } }, label)
  show(
    h('div', { class: 'rv-card' }, h('p', { style: { margin: 0 } }, 'Le juge apprend de tes revues : chaque semaine (ou dès 20 désaccords), un agent lit les commits où son niveau était faux et propose des leçons. Chaque leçon est rejouée sur tes revues passées avant d\'arriver ici : elle ne doit pas ajouter de raté. Une leçon adoptée entre dans la consigne du juge.'),
      h('div', { class: 'rv-bar', style: { marginTop: '8px' } }, h('button', { class: 'k-btn', onclick: async (e) => { e.target.disabled = true; e.target.textContent = 'Apprentissage… (quelques minutes)'; await run('learn', {}); lessons.load(true); e.target.disabled = false; e.target.textContent = 'Apprendre maintenant' } }, 'Apprendre maintenant'))),
    h('div', { class: 'rv-card' }, h('h3', { style: { margin: '0 0 6px' } }, `Proposées (${proposed.length})`),
      ...(proposed.length ? proposed.map((l) => line(l, [btn('Adopter', 'approve', l.id), btn('Écarter', 'reject', l.id)])) : [h('p', { class: 'rv-why' }, 'Aucune pour l\'instant.')])),
    h('div', { class: 'rv-card' }, h('h3', { style: { margin: '0 0 6px' } }, `Actives (${active.length})`),
      ...(active.length ? active.map((l) => line(l, [btn('Retirer', 'drop', l.id)])) : [h('p', { class: 'rv-why' }, 'Le juge suit sa consigne de base.')])))
}

queue.subscribe((rows) => {
  const ids = new Set(rows.filter((r) => r.level !== 'mine' && r.level !== 'pending').map((r) => r.id))
  if (seen) {
    const fresh = rows.filter((r) => ids.has(r.id) && !seen.has(r.id))
    if (fresh.length) {
      const r = fresh.at(-1)
      toast(`Nouveau commit à revoir : ${r.repo} « ${r.message} » — ${r.label}`, TONE[r.level] || 's1', 8000)
      if (document.hidden && 'Notification' in window && Notification.permission === 'granted') new Notification(`Revue : ${r.label}`, { body: `${r.repo} · ${r.message}` })
      if (!current || !rows.some((x) => x.repo === current.repo && x.sha === current.sha)) current = { repo: r.repo, sha: r.sha }
    }
  }
  seen = ids
  const settled = !queue.meta.stale && !queue.meta.refreshing
  if (settled && current && !rows.some((x) => x.repo === current.repo && x.sha === current.sha)) { current = null; history.replaceState(null, '', location.pathname) }
  if (tab === 'review') render()
  else renderTabs()
})
conf.subscribe(() => tab === 'confiance' && render())
lessons.subscribe(() => tab === 'lecons' && render())
addEventListener('hashchange', () => { const w = fromHash(); if (w) { current = w; openedAt = Date.now(); feel = 'unset'; opened = false; render() } })
addEventListener('keydown', (e) => {
  if (tab !== 'review' || /TEXTAREA|INPUT/.test(document.activeElement?.tagName || '')) return
  const items = reviewable(queue.rows || [])
  const i = items.findIndex((r) => current && r.repo === current.repo && r.sha === current.sha)
  if (e.key === 'j' && items[i + 1]) select(items[i + 1])
  if (e.key === 'k' && i > 0) select(items[i - 1])
})
