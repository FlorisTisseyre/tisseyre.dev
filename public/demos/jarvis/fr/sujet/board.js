// Snapshot of jarvis boards/sujet/board.js @ 39e5c46 (comments removed, UI in French, as in Jarvis), by src/demos/jarvis/_snapshot/snapshot.mjs: do not edit.
/* eslint-disable */
import { source, actionButton, h, morph } from '../kit/kit.js'
import { CSS as PILOT_CSS, askBlock, agentPilot, keepFocus, composeBox, bridgeView, bridgeTurns, bridgePending, bridgeCompose } from '../cerveau/pilot.js'
import { icon, ICON_CSS } from '../cerveau/icon.js'
import { PAL } from '../cerveau/palette.js'
import { parts, gist, list, linkCard, URLS, PROMPT, ticketFor } from './view.js'

const subject = new URLSearchParams(location.search).get('subject') ?? ''
const repo = location.pathname.split('/')[2] ?? 'jarvis'
const inSlot = parent !== window
const spaceKey = parts(subject).space ?? 'jarvis'
const tint = (t) => PAL[t].space[spaceKey] ?? PAL[t].space.ailleurs
const ico = (node) => icon(node, 'var(--cv-space)')
const HUSH = ''

const keep = (el) => { const ph = h('div'); ph.keep = el; return ph }

const pending = new Map()
const PENDING_MS = 3 * 60_000
const FEW_REFINE = 3

const SCREENS = {}

document.head.append(h('style', {}, `
  #board { --cv-space: ${tint('dark')}; padding: 0; gap: 0; min-height: 100vh; background: var(--cv-bg); }
  :root[data-theme="light"] #board { --cv-space: ${tint('light')}; }
  @media (prefers-color-scheme: light) { :root:not([data-theme]) #board { --cv-space: ${tint('light')}; } }
  .sj { padding: 14px 16px 40px; display: flex; flex-direction: column; color: var(--cv-ink2); font: 12px/1.5 var(--cv-mono); }
  .sj-head { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
  .sj-head .dot { width: 12px; height: 12px; border-radius: 50%; background: var(--cv-space); box-shadow: 0 0 8px var(--cv-space); }
  .sj-head .n { color: var(--cv-ink); font-size: 15px; font-weight: 600; flex: 1; }
  .sj-head .n small { color: var(--cv-mute); font-weight: 400; font-size: 11px; margin-left: 8px; }
  .sj-new { border: 1px solid var(--cv-space); color: var(--cv-ink); background: color-mix(in srgb, var(--cv-space) 16%, transparent); border-radius: 6px; padding: 6px 10px; font: 600 12px/1 var(--cv-mono); cursor: pointer; }
  .sj-new kbd { font: inherit; font-weight: 400; color: var(--cv-soft); margin-left: 6px; }
  .sj-gap { height: 12px; }
  .sj-empty { color: var(--cv-faint); padding: 6px 0 0 42px; }
  /* the one row: icon 32, name, aside; context under it; attention = more lines + gestures, never a frame */
  .sj-row { display: grid; grid-template-columns: 32px minmax(0, 1fr) auto; column-gap: 10px; align-items: center; padding: 6px 8px; margin: 0 -8px; border-radius: 6px; cursor: pointer; }
  .sj-row:hover { background: var(--cv-hover); }
  .sj-row .t { color: var(--cv-ink); font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .sj-row .t i { font-style: normal; color: var(--cv-ink2); margin-left: 8px; }
  .sj-row.tk .t { color: var(--cv-ink2); } .sj-row.tk .t i { color: var(--cv-soft); }
  .sj-row .a { color: var(--cv-mute); font-size: 11px; white-space: nowrap; }
  .sj-row .c { grid-column: 2 / 4; color: var(--cv-mute); font-size: 11.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .sj-row.big .c { white-space: normal; color: var(--cv-ink); font-size: 12.5px; line-height: 1.55; margin: 3px 0 8px; display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; }
  .sj-row .do { grid-column: 2 / 4; display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 4px; cursor: default; }
  .sj-row .do:empty { display: none; }
  .sj-row { position: relative; }
  .sj-row > .x { position: absolute; right: 6px; top: 4px; display: none; }
  .sj-row:hover > .x, .sj-row > .x.confirm { display: inline-flex; }
  .sj-panel .cv-turns { margin-left: 42px; }
  .sj-row .do > .cv-compose { flex-basis: 100%; }
  .sj-panel .sj-front { margin-left: 42px; }
  .sj-top .n b { font-weight: inherit; }
  .sj-top .n b.named { animation: sj-named 1.6s var(--ease, ease-out); }
  @keyframes sj-named { from { color: var(--cv-space); text-shadow: 0 0 12px var(--cv-space); } }
  .sj-row .do .cv-ask { width: 100%; }
  .sj-row.gone .t { color: var(--cv-soft); }
  .sj-row .reopen { visibility: hidden; padding: 2px 8px; }
  .sj-row:hover .reopen { visibility: visible; }
  .sj-more { color: var(--cv-mute); font-size: 11px; margin: 2px 0 0 42px; display: flex; gap: 14px; align-items: center; }
  .sj-more button { font: inherit; color: var(--cv-soft); background: none; border: 0; padding: 0; cursor: pointer; }
  .sj-more button:hover { color: var(--cv-ink); }
  .sj-more .k-btn { padding: 2px 8px; }
  .sj-bottom { margin-top: 18px; padding-top: 10px; border-top: 1px solid var(--cv-line); }
  .sj-fold { font: inherit; font-size: 11px; color: var(--cv-mute); background: none; border: 0; padding: 0; cursor: pointer; }
  .sj-fold:hover { color: var(--cv-ink2); }
  .sj .k-btn.go { background: var(--cv-space); border-color: var(--cv-space); color: #fff; font-weight: 600; }
  .sj .k-btn.ok { background: var(--cv-ok); border-color: var(--cv-ok); color: #06120c; font-weight: 600; }

  /* the panel: a moment of focus, big */
  .sj-panel { max-width: 920px; padding: 18px 28px 40px; display: flex; flex-direction: column; gap: 16px; }
  .sj-top { display: grid; grid-template-columns: 32px 1fr auto; gap: 10px; align-items: center; }
  .sj-top .n { color: var(--cv-ink); font-size: 19px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .sj-top .n i { font-style: normal; color: var(--cv-soft); font-weight: 400; font-size: 13px; margin-left: 10px; }
  .sj-esc { font: 11px var(--cv-mono); color: var(--cv-mute); border: 1px solid var(--cv-edge); border-radius: 5px; padding: 3px 8px; background: none; cursor: pointer; }
  .sj-ctx { display: grid; grid-template-columns: 110px 1fr; gap: 6px 14px; margin: 0 0 0 42px; }
  .sj-ctx dt { color: var(--cv-mute); } .sj-ctx dd { margin: 0; color: var(--cv-ink); }
  .sj-ctx dd.warn { color: var(--cv-amber); }
  .sj-ctx a { color: var(--cv-soft); }
  .sj-desc { margin: 0 0 0 42px; color: var(--cv-ink2); font: 13px/1.6 -apple-system, BlinkMacSystemFont, sans-serif; white-space: pre-wrap; max-height: 34vh; overflow: auto; border-left: 2px solid var(--cv-line); padding-left: 12px; }
  .sj-compose { border: 1px solid color-mix(in srgb, var(--cv-space) 45%, var(--cv-edge)); background: var(--cv-field); border-radius: 12px; padding: 14px 18px; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 0 0 4px color-mix(in srgb, var(--cv-space) 10%, transparent); }
  [data-skin] .sj-compose textarea, .sj-compose textarea { border: 0; background: transparent; padding: 0; resize: none; min-height: 120px; color: var(--cv-ink); font: 15px/1.6 -apple-system, BlinkMacSystemFont, sans-serif; outline: none; }
  .sj-live { display: none; align-items: baseline; gap: 8px; color: var(--cv-soft); font: 15px/1.6 -apple-system, BlinkMacSystemFont, sans-serif; }
  .sj-live.on { display: flex; }
  .sj-live::before { content: ""; flex: none; width: 8px; height: 8px; border-radius: 50%; background: #ff5d7a; box-shadow: 0 0 8px #ff5d7a; animation: sjpulse 1s ease-in-out infinite; transform: translateY(-1px); }
  @keyframes sjpulse { 50% { opacity: .35; } }
  .sj-links { display: flex; gap: 10px; flex-wrap: wrap; }
  .sj-links:empty { display: none; }
  .sj-link { position: relative; width: 220px; border: 1px solid var(--cv-edge); border-radius: 6px; background: var(--cv-card); padding: 9px 12px; display: flex; flex-direction: column; gap: 3px; text-decoration: none; }
  .sj-link .src { display: flex; gap: 6px; align-items: center; color: var(--cv-mute); font-size: 10.5px; }
  .sj-link .src b { width: 14px; height: 14px; border-radius: 3px; display: inline-flex; align-items: center; justify-content: center; font: 700 9px/1 -apple-system, sans-serif; color: #fff; background: var(--cv-space); }
  .sj-link .nm { color: var(--cv-ink); font: 12.5px/1.35 -apple-system, sans-serif; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .sj-link .x { position: absolute; top: 3px; right: 6px; color: var(--cv-mute); background: none; border: 0; cursor: pointer; font-size: 13px; }
  .sj-bar { display: flex; align-items: center; gap: 10px; }
  .sj-bar .hint { flex: 1; color: var(--cv-mute); font-size: 11px; }
  .sj-drafts { color: var(--cv-mute); font-size: 11px; }
  .sj-draft { display: grid; grid-template-columns: 1fr auto; gap: 8px; padding: 5px 0; border-top: 1px solid var(--cv-line); color: var(--cv-ink2); cursor: pointer; }
  .sj-draft:hover { color: var(--cv-ink); }
  .sj-draft .k-btn { font: inherit; font-size: 13px; color: var(--cv-mute); background: none; border: 0; padding: 0 4px; cursor: pointer; align-self: start; }
  .sj-draft .k-btn:hover { color: var(--cv-ko); background: none; }
  .sj-say { margin-left: 42px; color: var(--cv-ink); font: 14px/1.6 -apple-system, sans-serif; border-left: 2px solid var(--cv-space); padding-left: 12px; }
  .sj-note { margin-left: 42px; color: var(--cv-mute); font-size: 11px; }
  ${PILOT_CSS}
  ${ICON_CSS}
`))

const root = h('div', { class: 'sj', 'data-board-id': `sujet:${subject}` })
document.getElementById('board').append(root)

if (!/^[a-z0-9][a-z0-9_-]*(\/[a-z0-9][a-z0-9_.-]*)?$/.test(subject)) {
  root.append(h('div', { class: 'sj-empty' }, 'Quel sujet ? Ajoute ?subject=northwind/checkout à l\'adresse.'))
} else build()

function build() {
  const { space, name } = parts(subject)
  const sujet = source('sujet', { subject })
  const pile = source('pile', { subject })
  const ideas = source('ideas', { subject })
  const asks = new Map()
  let refineAll = false, closedOpen = false

  let panel = null
  const drafts = new Map()
  let fromIdea = null

  const data = () => ({ v: sujet.rows && !Array.isArray(sujet.rows) ? sujet.rows : { waits: [], agents: [], closed: [] }, p: pile.rows && !Array.isArray(pile.rows) && pile.rows.project ? pile.rows : null })

  const rerender = () => {
    const back = keepFocus(), here = keepField()
    bindPending(data().v)
    if (panel) renderPanel(); else renderList()
    back(); here()
  }
  const changed = (src) => { let last = null; return () => { const k = JSON.stringify([src.rows, src.meta.error ?? null]); if (k !== last) { last = k; rerender() } } }
  for (const s of [sujet, pile, ideas]) s.subscribe(changed(s))

  const every = (ms, f) => setInterval(() => { if (document.visibilityState === 'visible') f() }, ms)
  every(60_000, () => pile.load()); every(15_000, () => ideas.load())
  every(30_000, rerender)

  function bindPending(v) {

    const ids = new Set([...pending.values()].map((x) => x.t.id))
    const named = (a) => /^[a-z]+-\d+$/i.test(a.name ?? '') || !!ticketFor(a.name, (k) => (ids.has(k) ? k : undefined))
    for (const [k, x] of pending) {

      if (Date.now() - x.at > PENDING_MS && (!x.sid || !v.agents.some((a) => a.sid === x.sid)) && panel?.key !== k) { pending.delete(k); continue }
      if (!x.sid) x.sid = v.agents.find((a) => (!named(a) || ticketFor(a.name, (k) => (k === x.t.id ? k : undefined))) && (a.since ?? 0) >= x.at - 5000 && ![...pending.values()].some((o) => o.sid === a.sid))?.sid ?? null
    }
  }

  function renderList() {
    const { v, p } = data()
    const g = list(v, p, [...pending.values()])
    for (const sid of asks.keys()) if (!g.attention.some((r) => r.sid === sid && r.question)) asks.delete(sid)
    const add = h('button', { class: 'sj-new', 'data-board-id': 'new', title: 'Lancer un agent sur une consigne libre' }, '＋ Agent', h('kbd', {}, 'N'))
    add.onclick = () => openPanel({ mode: 'new' })
    const screen = SCREENS[subject] && h('button', { class: 'sj-new', 'data-board-id': 'screen' }, `${SCREENS[subject].label} ›`)
    if (screen) screen.onclick = () => { if (inSlot) parent.postMessage({ cv: 'zoom' }, location.origin); location.href = `/b/${repo}/${SCREENS[subject].board}/?embed=1&back=${encodeURIComponent(location.pathname + location.search)}` }
    const out = [h('div', { class: 'sj-head' }, h('span', { class: 'dot' }), h('span', { class: 'n' }, name, space ? h('small', {}, space) : null), screen, add)]
    if (sujet.meta.error) out.push(h('div', { class: 'sj-empty' }, `jarvisd ne répond pas : ${sujet.meta.error.stderr?.split('\n')[0] ?? ''}`))
    if (pile.meta.error) out.push(h('div', { class: 'sj-empty' }, `Pile : ${pile.meta.error.stderr?.split('\n').at(-2) ?? 'échec'}`))
    const groups = [g.attention.map(row), g.running.map(row), g.launch.map(row),
      g.refine.length ? [...(refineAll ? g.refine : g.refine.slice(0, FEW_REFINE)).map(row), refineMore(g.refine, p)] : [], g.blocked.map(row)].filter((x) => x.length)
    groups.forEach((x, i) => { if (i) out.push(h('div', { class: 'sj-gap' })); out.push(...x) })
    if (!groups.length && sujet.rows) out.push(h('div', { class: 'sj-empty' }, "Rien en cours. ＋ Agent pour lancer quelque chose."))
    if (g.closed.length) {
      const fold = h('button', { class: 'sj-fold', 'data-board-id': 'closed:more' }, `${closedOpen ? '▾' : '▸'} ${g.closed.length} fermé${g.closed.length > 1 ? 's' : ''} récemment`)
      fold.onclick = () => { closedOpen = !closedOpen; rerender() }
      out.push(h('div', { class: 'sj-bottom' }, fold, ...(closedOpen ? g.closed.map(row) : [])))
    }
    morph(root, ...out)
  }
  function refineMore(rows, p) {
    const rest = rows.length - FEW_REFINE
    const more = rest > 0 ? h('button', { 'data-board-id': 'refine:more' }, refineAll ? 'moins' : `+ ${rest} à raffiner`) : null
    if (more) more.onclick = () => { refineAll = !refineAll; rerender() }

    const sort = actionButton('launch', { subject, prompt: PROMPT.sort(p.refine) }, { mount: false, label: 'Trier', onDone: () => setTimeout(() => pile.load(), 4000) })
    sort.title = 'Un agent pose le label agent-ready là où la description suffit'
    return h('div', { class: 'sj-more' }, more, sort)
  }

  function row(r) {
    const tk = r.node.kind === 'ticket', gone = r.node.state === 'closed'
    const el = h('div', { class: `sj-row${r.big ? ' big' : ''}${tk ? ' tk' : ''}${gone ? ' gone' : ''}`, 'data-board-id': r.key },
      ico(r.node), h('span', { class: 't', title: r.title || r.name }, r.name, r.title ? h('i', {}, r.title) : null),
      gone ? actionButton('reopen', { sid: r.sid }, { mount: false }) : h('span', { class: 'a' }, r.aside),
      r.ctx ? h('span', { class: 'c', title: r.ctx }, r.ctx) : null)
    if (gone) el.querySelector('[data-board-id="action:reopen"]').classList.add('reopen')
    if (tk) el.onclick = () => openPanel({ mode: r.node.state === 'refine' ? 'refine' : 'launch', t: r.t })
    else if (r.sid && !gone) el.onclick = () => showAgent(r.sid)
    if (r.big) { const d = h('div', { class: 'do' }, ...gestures(r), r.sid && !gone ? closeButton(r.sid) : null); d.onclick = (e) => e.stopPropagation(); el.append(d) }
    else if (r.sid && !gone && !tk) el.append(closeButton(r.sid, 'x'))
    return el
  }

  let armed = null, armedAt = 0, armedTimer = null
  function closeButton(sid, cls = '') {
    const b = actionButton('stop', { sid }, { mount: false, label: 'Fermer', onDone: () => pile.load() })
    if (cls) b.classList.add(cls)
    const run = b.onclick
    if (armed !== sid) {
      b.onclick = (e) => { e.stopPropagation(); armed = sid; armedAt = performance.now(); clearTimeout(armedTimer); armedTimer = setTimeout(() => { armed = null; rerender() }, 4000); rerender() }
      return b
    }
    b.textContent = 'Confirmer la fermeture ?'
    b.classList.add('confirm')
    b.onclick = (e) => { e.stopPropagation(); if (e.detail > 1 || performance.now() - armedAt < 500) return; clearTimeout(armedTimer); armed = null; run(e) }
    return b
  }

  function gestures(r) {
    const st = r.node.state
    if (st === 'waiting') {
      if (!r.question) return [actionButton('focus', { sid: r.sid }, { mount: false, label: 'Ouvrir dans le terminal', advance: false })]
      if (!asks.has(r.sid)) { const s = source('thread', { sid: r.sid }); s.subscribe(changed(s)); asks.set(r.sid, s) }
      const t = asks.get(r.sid).rows
      if (t && !Array.isArray(t) && t.pending) return [askBlock(r.sid, t.pending, { rerender, reload: () => asks.get(r.sid)?.load() })]
      return t && !Array.isArray(t) ? [actionButton('focus', { sid: r.sid }, { mount: false, label: 'Ouvrir dans le terminal', advance: false })] : []
    }
    if (st === 'review') { const b = h('button', { class: 'k-btn', 'data-board-id': 'open:review' }, 'Revoir'); b.onclick = openReview; return [b] }

    if (st === 'done' && r.step) {
      const close = (name, label) => actionButton(name, { sid: r.sid }, { mount: false, label, onDone: () => pile.load() })
      if (!r.ticket) { const b = close('close', 'Clore'); b.classList.add('ok'); return [keep(composeBox(r.sid, 'Une consigne de plus… (Entrée)')), b] }
      const b = close('closeDone', `Clore · ${r.ticket} Done`); b.classList.add('ok')
      return [keep(composeBox(r.sid, 'Une consigne de plus… (Entrée)')), b, close('close', 'Clore sans Done')]
    }

    if (st === 'done') return [keep(composeBox(r.sid, 'Une consigne de plus… (Entrée)'))]
    return []
  }

  function showAgent(sid) {
    if (inSlot) parent.postMessage({ cv: 'select', id: `agent:${sid}` }, location.origin)
    else actionButton('focus', { sid }, { mount: false, advance: false }).click()
  }

  function openPanel(p) {
    panel = p
    if (inSlot) parent.postMessage({ cv: 'zoom' }, location.origin)
    rerender()
    requestAnimationFrame(() => root.querySelector('.sj-compose textarea')?.focus())
  }
  function closePanel() {
    if (!panel) return
    panel = null
    if (inSlot) parent.postMessage({ cv: 'unzoom' }, location.origin)
    stopLive()
    rerender()
  }

  addEventListener('message', (e) => { if (e.origin === location.origin && e.data?.cv === 'zoomed' && !e.data.on && panel) { panel = null; stopLive(); rerender() } })
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel) { e.preventDefault(); closePanel() }
    if (!panel && (e.key === 'n' || e.key === 'N') && !e.metaKey && !e.ctrlKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName ?? '')) { e.preventDefault(); openPanel({ mode: 'new' }) }
  })

  let shown = null
  let ta = null
  function renderPanel() {
    const { v, p } = data()
    const key = panel.t?.id ?? 'new'
    const esc = h('button', { class: 'sj-esc', title: 'Échap' }, '⎋')
    esc.onclick = closePanel
    if (panel.key) { shown = null; return renderLaunched(v, p, esc) }
    const t = panel.t, mode = panel.mode

    const others = v.agents.filter((a) => a.status === 'busy').map((a) => a.name)
    const sig = JSON.stringify([mode, t, others, mode === 'new' ? ideas.rows : null])
    if (sig === shown && ta?.isConnected) return
    shown = sig
    const node = { kind: 'ticket', state: mode === 'new' ? 'launch' : mode }
    const out = [h('div', { class: 'sj-top' }, ico(node), h('span', { class: 'n' }, t ? t.id : 'Nouvel agent', h('i', {}, t ? t.title : name)), esc)]
    if (t) {
      out.push(h('dl', { class: 'sj-ctx' },
        ...(mode === 'refine' && t.missing?.length ? [h('dt', {}, 'manque'), h('dd', { class: 'warn' }, t.missing.join(', '))] : []),
        ...(t.blockers?.length ? [h('dt', {}, 'après'), h('dd', { class: 'warn' }, t.blockers.join(', '))] : []),
        ...(others.length ? [h('dt', {}, 'à côté'), h('dd', {}, `${others.join(', ')} ${others.length > 1 ? 'tournent' : 'tourne'} sur le sujet`)] : []),
        h('dt', {}, 'ticket'), h('dd', {}, ticketLink(t))))
      if (t.description?.trim()) out.push(h('div', { class: 'sj-desc' }, t.description.trim()))
    }
    if (!ta) {
      ta = h('textarea', { spellcheck: 'false', 'data-board-id': 'draft:panel' })
      ta.oninput = () => { drafts.set(ta.dataset.key, ta.value); drawLinks() }
      ta.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Escape') { e.preventDefault(); closePanel() } if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); root.querySelector('[data-board-id="panel:go"]')?.click() } }
    }
    if (ta.dataset.key !== key) { ta.dataset.key = key; ta.value = drafts.get(key) ?? '' }
    ta.placeholder = mode === 'new' ? 'Ce que tu veux. Texte, dictée (⌘ droit), captures et liens collés.'
      : mode === 'refine' ? "Ce que tu sais déjà du ticket (facultatif). L'agent te pose ses questions ici."
        : 'Une consigne en plus (facultatif). Texte, dictée, captures, liens.'
    const go = h('button', { class: 'k-btn go', 'data-board-id': 'panel:go' }, `${mode === 'refine' ? 'Raffiner' : 'Lancer'} ⌘↵`)
    go.onclick = () => launch(mode, t)
    const later = mode === 'new' ? actionButton('ideaAdd', () => ({ subject, text: ta.value.trim() }), { mount: false, label: 'Plus tard', onDone: () => { drafts.delete('new'); ta.value = ''; ideas.load(); closePanel() } }) : null
    out.push(h('div', { class: 'sj-compose' }, ta, live, links, h('div', { class: 'sj-bar' }, h('span', { class: 'hint' }, '⌘ droit maintenu : la dictée s\'écrit ici'), later, go)))
    if (mode === 'new') out.push(draftList())
    drawLinks()
    startLive()
    morph(root, h('div', { class: 'sj-panel' }, ...out))
  }
  function launch(mode, t) {
    const extra = ta.value.trim()
    if (mode === 'new' && extra.length < 2) { ta.focus(); return }
    const prompt = mode === 'new' ? extra : mode === 'refine' ? PROMPT.refine(t, extra) : PROMPT.take(t, extra)
    const key = t?.id ?? `new:${Date.now()}`, at = Date.now()
    pending.set(key, { t: t ?? { id: 'nouvel agent', title: gist(extra, 80), free: true }, at, sid: null })
    const idea = mode === 'new' ? fromIdea : null
    actionButton('launch', { subject, prompt }, { mount: false, label: t ? `Lancer ${t.id}` : 'Lancer', onDone: () => {
      drafts.delete(t?.id ?? 'new'); if (idea) actionButton('ideaDrop', { subject, id: idea }, { mount: false, onDone: () => ideas.load() }).click()
      setTimeout(() => pile.load(), 4000)
    }, onFail: () => { pending.delete(key); panel = { mode, t }; rerender() } }).click()
    fromIdea = null
    ta.value = ''
    panel = { mode, t, key, at }
    stopLive()
    rerender()
  }

  function renderLaunched(v, p, esc) {
    const x = pending.get(panel.key)
    const a = x?.sid ? v.agents.find((y) => y.sid === x.sid) : null
    const g = list(v, p, x ? [x] : [])
    const r = a ? g.attention.concat(g.running).find((y) => y.sid === a.sid) : g.running.find((y) => y.key === `launching:${x?.t.id}`)
    const node = r?.node ?? { kind: 'agent', state: 'running' }

    const nm = a ? (r?.name ?? a.name) : null
    if (nm && panel.name && nm !== panel.name) panel.named = Date.now()
    if (nm) panel.name = nm
    const title = h('b', { class: panel.named && Date.now() - panel.named < 1600 ? 'named' : '' }, nm ?? x?.t.id ?? 'Agent')
    const out = [h('div', { class: 'sj-top' }, ico(node), h('span', { class: 'n' }, title, h('i', {}, r?.title || (panel.t?.title ?? ''))), esc)]
    const pv = a ? bridgeView(a.sid, rerender) : undefined
    if (!a) out.push(h('div', { class: 'sj-note' }, 'Il démarre…'))
    else if (pv) {
      out.push(keep(bridgeTurns(a.sid, pv, { last: 5 })))
      out.push(h('div', { class: 'sj-front' }, pv.pending ? keep(bridgePending(a.sid, pv)) : keep(bridgeCompose(a.sid, pv.busy))))
    } else if (pv === null) out.push(agentPilot(a.sid, rerender, { waiting: a.status === 'waiting' }))
    else out.push(h('div', { class: 'sj-note' }, 'Il lit le sujet…'))
    out.push(h('div', { class: 'sj-note' }, a ? h('span', {}, '⎋ pour revenir au sujet · ', closeButton(a.sid)) : '⎋ pour revenir au sujet.'))
    morph(root, h('div', { class: 'sj-panel' }, ...out))
  }
  function draftList() {
    const rows = Array.isArray(ideas.rows) ? [...ideas.rows].reverse() : []
    if (!rows.length) return h('div')
    return h('div', { class: 'sj-drafts' }, 'Brouillons', ...rows.map((i) => {
      const drop = actionButton('ideaDrop', { subject, id: i.id }, { mount: false, label: '×', onDone: () => ideas.load() })
      const el = h('div', { class: 'sj-draft', 'data-board-id': `idea:${i.id}`, title: 'Clic : reprendre ce brouillon' }, h('span', {}, i.text), drop)
      el.onclick = () => { ta.value = i.text; drafts.set('new', i.text); fromIdea = i.id; drawLinks(); ta.focus() }
      return el
    }))
  }

  const links = h('div', { class: 'sj-links' })
  function drawLinks() {
    const urls = [...new Set((ta?.value ?? '').match(URLS) ?? [])]
    links.replaceChildren(...urls.map(linkCard).filter(Boolean).map((c) => {
      const x = h('button', { class: 'x', title: 'Retirer' }, '×')
      x.onclick = (e) => { e.preventDefault(); ta.value = ta.value.split(c.url).join('').replace(/[ \t]{2,}/g, ' '); drafts.set(ta.dataset.key, ta.value); drawLinks() }
      return h('a', { class: 'sj-link', href: c.url, target: '_blank', title: c.url }, h('span', { class: 'src' }, h('b', {}, c.badge), c.src), h('span', { class: 'nm' }, c.name), x)
    }))
  }

  const live = h('div', { class: 'sj-live', 'data-board-id': 'live' })
  let es = null
  function startLive() {
    if (es) return
    try { es = new EventSource(`${HUSH}/dictate/live`) } catch { return }
    es.onmessage = (e) => {
      let s; try { s = JSON.parse(e.data) } catch { return }
      const on = !!s?.active && document.activeElement === ta
      live.classList.toggle('on', on)
      live.textContent = on ? (s.text || '…') : ''
    }
    es.onerror = () => { live.classList.remove('on') }
  }
  function stopLive() { es?.close(); es = null; live.classList.remove('on') }
}

function keepField() {
  const a = document.activeElement
  if (!a || !/^(TEXTAREA|INPUT)$/.test(a.tagName)) return () => {}
  const s = a.selectionStart, e = a.selectionEnd
  return () => { if (a.isConnected && document.activeElement !== a) { a.focus(); try { a.setSelectionRange(s, e) } catch {} } }
}

function ticketLink(t) {
  const a = h('a', { href: t.url, target: '_blank' }, t.url?.startsWith('file://') ? `${t.id}.md` : t.url)
  if (t.url?.startsWith('file://')) a.onclick = (e) => { e.preventDefault(); actionButton('ticketOpen', { path: decodeURI(t.url.slice(7)) }, { mount: false }).click() }
  return a
}

function openReview(e) {
  e?.stopPropagation()
  if (inSlot) parent.postMessage({ cv: 'open', board: `${repo}/review` }, location.origin)
  else location.assign('../review/index.html')
}
