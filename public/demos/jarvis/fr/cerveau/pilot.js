// Snapshot of jarvis boards/cerveau/pilot.js @ 39e5c46 (comments removed, UI in French, as in Jarvis), by src/demos/jarvis/_snapshot/snapshot.mjs: do not edit.
/* eslint-disable */
import { source, actionButton, h } from '../kit/kit.js'
import { LiveTurn, SubList, subsOf, TURN_CSS } from './turn.js'
import { render as renderCard, frame, CARDS_CSS } from './cards.js'

export const CSS = `
  .cv-pilot { margin: 10px 0; display: flex; flex-direction: column; gap: 8px; }
  .cv-pilot .k { color: var(--cv-amber); }
  .cv-say { border-top: 1px solid var(--cv-line); padding-top: 6px; font-size: 12px; }
  .cv-say .who { color: var(--cv-mute); font-size: 10px; letter-spacing: .15em; text-transform: uppercase; }
  .cv-say.user .who { color: var(--cv-amber); }
  .cv-say .txt { color: var(--cv-ink2); white-space: pre-wrap; word-break: break-word; max-height: 220px; overflow: auto; margin-top: 2px; }
  .cv-say.user .txt { color: var(--cv-ink); }
  .cv-ask { border: 1px solid var(--cv-amber); border-radius: 8px; padding: 10px; display: flex; flex-direction: column; gap: 6px; }
  .cv-ask .q { color: var(--cv-ink); }
  .cv-ask .k-btn { text-align: left; white-space: normal; }
  .cv-ask .d { color: var(--cv-mute); font-size: 11px; display: block; }
  .cv-ask .k-btn.on { border-color: var(--cv-amber); color: var(--cv-amber); }
  .cv-ask .qn { border-top: 1px solid var(--cv-line); padding-top: 6px; display: flex; flex-direction: column; gap: 6px; }
  .cv-ask .qn:first-child { border-top: 0; padding-top: 0; }
  .cv-ask .qn .hd { color: var(--cv-mute); font-size: 10px; letter-spacing: .15em; text-transform: uppercase; }
  .cv-ask.sent { border-color: var(--cv-ok); } .cv-ask.sent .q { color: var(--cv-ok); }
  .cv-draft { width: 100%; box-sizing: border-box; min-height: 54px; resize: vertical; background: var(--cv-field); border: 1px solid var(--cv-edge);
              border-radius: 6px; color: var(--cv-ink); padding: 7px 10px; font: 12px/1.45 ui-monospace, "SF Mono", Menlo, monospace; outline: none; }
  .cv-draft:focus { border-color: var(--cv-amber); }
  .cv-files { color: var(--cv-mute); font-size: 11px; word-break: break-all; }
  .cv-launched { color: var(--cv-ok); font-size: 12px; } .cv-launched .d { color: var(--cv-mute); font-size: 11px; display: block; }
  .cv-rename { display: flex; gap: 6px; align-items: center; } .cv-rename .cv-draft { flex: 1; resize: none; min-height: 0; }
  .cv-cmux { position: fixed; right: 72px; top: 12px; z-index: 5; }
  /* the agent's card: one decision in front, the rest folded */
  .cv-name { all: unset; display: block; width: 100%; box-sizing: border-box; font: 600 18px/1.25 -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif;
             color: var(--cv-ink); border-radius: 6px; padding: 2px 6px; margin: 4px -6px 2px; cursor: text; }
  .cv-name:hover { background: var(--cv-hover); } .cv-name:focus { background: var(--cv-field); box-shadow: 0 0 0 1px var(--cv-amber); }
  .cv-md { font: 13px/1.45 -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif; color: var(--cv-ink); word-break: break-word; }
  .cv-md p { margin: 0 0 6px; } .cv-md p:last-child { margin-bottom: 0; }
  .cv-md ul { margin: 0 0 6px; padding-left: 18px; } .cv-md li { margin-bottom: 1px; }
  .cv-md h4 { margin: 8px 0 4px; font-size: 13px; }
  .cv-md a { color: var(--cv-peer); text-decoration: none; } .cv-md a:hover { text-decoration: underline; }
  .cv-md code { font: 12px ui-monospace, "SF Mono", Menlo, monospace; background: var(--cv-field); border: 1px solid var(--cv-line); border-radius: 4px; padding: 0 4px; }
  .cv-md pre { font: 12px/1.45 ui-monospace, "SF Mono", Menlo, monospace; background: var(--cv-field); border: 1px solid var(--cv-line); border-radius: 6px; padding: 8px 10px; overflow-x: auto; margin: 0 0 9px; }
  .cv-said { font-size: 10px; letter-spacing: .15em; text-transform: uppercase; color: var(--cv-mute); margin: 14px 0 6px; }
  .cv-compose { display: flex; align-items: flex-end; gap: 8px; margin-top: 14px; background: var(--cv-field); border: 1px solid var(--cv-edge);
                border-radius: 14px; padding: 8px 8px 8px 14px; transition: border-color .15s; }
  .cv-compose:focus-within { border-color: var(--cv-amber); }
  .cv-compose .cv-draft { all: unset; flex: 1; min-height: 22px; max-height: 240px; overflow-y: auto; white-space: pre-wrap; word-break: break-word;
                          font: 13.5px/22px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif; color: var(--cv-ink); }
  .cv-compose .cv-draft::placeholder { color: var(--cv-mute); }
  .cv-send.k-btn { flex: none; width: 32px; height: 32px; padding: 0; border-radius: 50%; border: 0; background: var(--cv-ink); color: var(--cv-bg); font: 700 16px/32px -apple-system, sans-serif; text-align: center; }
  .cv-send.k-btn:disabled { opacity: .5; }
  .cv-fold { margin-top: 16px; border-top: 1px solid var(--cv-line); padding-top: 10px; }
  .cv-fold > summary { cursor: pointer; color: var(--cv-mute); font-size: 10px; letter-spacing: .15em; text-transform: uppercase; list-style: none; }
  .cv-fold > summary::before { content: '▸ '; } .cv-fold[open] > summary::before { content: '▾ '; }
  .cv-fold .cv-say .txt { max-height: none; overflow: visible; }
  /* the question: same type as the message, options as wide buttons, the free answer as a compose box */
  .cv-ask { border-radius: 12px; padding: 10px 12px; gap: 5px; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif; }
  .cv-ask .q { font: 600 14px/1.35 -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif; margin-bottom: 4px; }
  .cv-ask .k-btn { font: 500 13px/1.3 -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif; padding: 6px 10px; border-radius: 9px; }
  .cv-ask .k-btn:hover { border-color: var(--cv-amber); }
  .cv-ask .d { font-size: 11.5px; font-weight: 400; margin-top: 1px; }
  .cv-ask .cv-draft { min-height: 0; height: 40px; border-radius: 9px; font: 13.5px/1.4 -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif; padding: 10px 12px; resize: none; }
  .cv-perm { border: 1px solid var(--cv-amber); border-radius: 10px; padding: 12px 14px; display: flex; gap: 12px; align-items: center; justify-content: space-between; color: var(--cv-ink); }
  .cv-perm-cmd { margin: 0; font: 11.5px/1.4 var(--cv-mono); color: var(--cv-ink2); background: var(--cv-field); border-radius: 6px; padding: 6px 8px; white-space: pre-wrap; word-break: break-word; max-height: 160px; overflow: auto; }
  .cv-turns { margin: 4px 0 2px; }
  .cv-stop.k-btn { flex: none; width: 32px; height: 32px; padding: 0; border-radius: 50%; background: none; border: 1px solid var(--cv-edge); color: var(--cv-soft); font: 15px/30px -apple-system, sans-serif; text-align: center; }
  .cv-stop.k-btn:hover { border-color: var(--cv-ko); color: var(--cv-ko); }
  .cv-stop[hidden] { display: none; }
  .cv-card-ask > .jk { border-color: rgba(245, 165, 36, .45); }
  .cv-ask .cv-prev { display: block; margin-top: 6px; }
` + TURN_CSS + CARDS_CSS

const drafts = new Map()
function draft(key, placeholder, send) {
  let ta = drafts.get(key)
  if (ta) ta.send = send
  else {
    ta = h('textarea', { class: 'cv-draft', placeholder, 'data-board-id': `draft:${key}`, spellcheck: 'false' })
    ta.onclick = (e) => e.stopPropagation()

    ta.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); ta.send()?.click() } }
    ta.send = send
    drafts.set(key, ta)
  }
  return ta
}

const take = (ta) => { const v = ta.value.trim(); ta.value = ''; return v }

export function keepFocus() {
  const a = document.activeElement
  if (!a?.classList?.contains('cv-draft')) return () => {}
  const s = a.selectionStart, e = a.selectionEnd
  return () => { if (a.isConnected) { a.focus(); a.setSelectionRange(s, e) } }
}

const threads = new Map()
let shown = null
function threadOf(sid, rerender) {
  if (!threads.has(sid)) {
    const src = source('thread', { sid })
    let last = null
    src.subscribe((rows) => { const k = JSON.stringify(rows); if (k !== last) { last = k; if (shown === sid) rerender() } })
    threads.set(sid, src)
  }
  shown = sid
  return threads.get(sid).rows
}
export const hide = () => { shown = null }

export function agentThread(sid, rerender) { const t = threadOf(sid, rerender); return !t || Array.isArray(t) ? null : t }
export const reloadThread = (sid) => threads.get(sid)?.load()

const LINK = /^\[([^\]\n]+)\]\((https?:\/\/[^)\s]+)\)$/
const inline = (s) => s.split(/(\*\*[^*\n]+\*\*|~~[^~\n]+~~|`[^`\n]+`|\[[^\]\n]+\]\(https?:\/\/[^)\s]+\))/).filter(Boolean).map((p) => {
  const a = p.match(LINK)
  if (a) { const l = h('a', { href: a[2], target: '_blank', rel: 'noopener' }, a[1]); l.onclick = (e) => e.stopPropagation(); return l }
  if (p.length > 4 && p.startsWith('~~') && p.endsWith('~~')) return h('s', {}, p.slice(2, -2))
  return p.length > 4 && p.startsWith('**') && p.endsWith('**') ? h('b', {}, p.slice(2, -2)) : p.length > 2 && p.startsWith('`') && p.endsWith('`') ? h('code', {}, p.slice(1, -1)) : p
})
export function md(text) {
  const out = []
  let list = null, para = [], fence = null
  const flush = () => { if (para.length) out.push(h('p', {}, ...para.flatMap((l, i) => [i ? h('br') : null, ...inline(l)]))); para = [] }
  for (const raw of String(text ?? '').split('\n')) {
    const l = raw.trimEnd()
    if (l.trimStart().startsWith('```')) { if (fence) { out.push(h('pre', {}, fence.join('\n'))); fence = null } else { flush(); list = null; fence = [] } continue }
    if (fence) { fence.push(raw); continue }
    const li = l.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)/)
    if (li) { flush(); if (!list) { list = h('ul'); out.push(list) } list.append(h('li', {}, ...inline(li[1]))); continue }
    list = null
    if (!l.trim()) { flush(); continue }
    const hd = l.match(/^#{1,4}\s+(.*)/)
    if (hd) { flush(); out.push(h('h4', {}, ...inline(hd[1]))); continue }
    para.push(l.trim())
  }
  if (fence) out.push(h('pre', {}, fence.join('\n')))
  flush()
  return h('div', { class: 'cv-md' }, ...out)
}

const boxes = new Map()
export function composeBox(sid, placeholder = "Orienter l'agent… (Entrée pour envoyer, Maj+Entrée pour une ligne)") {
  if (boxes.has(sid)) return boxes.get(sid)
  const ta = draft(`reply:${sid}`, placeholder, () => send)
  ta.rows = 1
  const grow = () => { ta.style.height = 'auto'; ta.style.height = `${Math.min(ta.scrollHeight, 240)}px` }
  ta.oninput = grow
  const send = actionButton('reply', () => ({ sid, text: take(ta) }), { mount: false, label: '↑', onDone: () => grow() })
  send.classList.add('cv-send'); send.title = 'Envoyer (Entrée)'
  const box = h('div', { class: 'cv-compose', 'data-board-id': 'compose' }, ta, send)
  boxes.set(sid, box)
  return box
}

const names = new Map()
export function nameEdit(sid, label) {
  let el = names.get(sid)
  if (!el) {
    el = h('input', { class: 'cv-draft cv-name', 'data-board-id': 'rename', spellcheck: 'false', title: 'Clic pour renommer · Entrée pour valider · Échap pour annuler' })
    let wanted = ''
    el.btn = actionButton('rename', () => ({ sid, name: wanted }), { mount: false })
    el.onclick = (e) => e.stopPropagation()
    el.onkeydown = (e) => {
      e.stopPropagation()
      if (e.key === 'Enter') { e.preventDefault(); wanted = el.value.trim(); if (wanted && wanted !== el.dataset.label) el.btn.click(); el.blur() }
      if (e.key === 'Escape') { el.value = el.dataset.label; el.blur() }
    }

    el.onblur = () => setTimeout(() => { if (document.activeElement !== el && (!wanted || wanted === el.dataset.label)) el.value = el.dataset.label }, 0)
    names.set(sid, el)
  }
  if (document.activeElement !== el && el.dataset.label !== label) el.value = label
  el.dataset.label = label
  return el
}

export const permBlock = () => h('div', { class: 'cv-perm', 'data-board-id': 'perm' }, h('span', {}, 'Il attend une permission que seul le terminal montre.'), cmuxButton({ mount: false }))

const short = (t, n = 1200) => t.length > n ? `${t.slice(0, n - 1)}…` : t

export function agentPilot(sid, rerender, { waiting = false } = {}) {
  const t = threadOf(sid, rerender)
  if (!t || Array.isArray(t)) return h('div', { class: 'cv-pilot' }, h('div', { class: 'cv-empty' }, 'Lecture du fil…'))
  const says = !t.entries.length ? [h('div', { class: 'cv-empty' }, 'Rien dit encore.')] : t.entries.slice(-4).map((e) => h('div', { class: `cv-say ${e.role}` },
    h('div', { class: 'who' }, e.role === 'user' ? 'toi' : 'agent'), h('div', { class: 'txt' }, short(e.text))))
  const files = t.files?.length ? h('div', { class: 'cv-files' }, 'ouverts : ', t.files.map((f) => f.split('/').pop()).join(' · ')) : null
  return h('div', { class: 'cv-pilot', 'data-board-id': 'pilot' }, h('div', { class: 'k' }, 'Fil'), ...says, files,
    t.pending ? askBlock(sid, t.pending, { rerender, reload: () => threads.get(sid)?.load() }) : replyBlock(sid, waiting))
}

const answered = new Map()
const HOLD = 20_000
export function askBlock(sid, pending, { rerender = () => {}, reload = () => {} } = {}) {
  const a = answered.get(sid)
  if (a && a.at === pending.at && Date.now() - a.t < HOLD)
    return h('div', { class: 'cv-ask sent', 'data-board-id': 'ask' }, h('div', { class: 'q' }, `✓ Réponse envoyée : ${a.label}`), h('span', { class: 'd' }, "L'agent reprend…"))
  const onDone = (label) => (r, p) => {
    answered.set(sid, { at: pending.at, label: label ?? `« ${short(p.text, 80)} »`, t: Date.now() })
    rerender()
    for (const ms of [700, 2000]) setTimeout(reload, ms)
    setTimeout(rerender, HOLD + 100)
  }
  const { questions } = pending
  const q = questions[0]
  if (questions.length !== 1 || q.multiSelect) return groupBlock(sid, pending, onDone)
  const free = draft(`ask:${sid}`, 'Autre réponse… (Entrée pour envoyer)', () => send)
  const send = actionButton('answerText', () => ({ sid, text: take(free) }), { mount: false, label: 'Répondre', onDone: onDone() })
  return h('div', { class: 'cv-ask', 'data-board-id': 'ask' }, h('div', { class: 'q' }, q.question),
    ...q.options.map((o, i) => {
      const b = actionButton('answerChoice', { sid, choice: String(i + 1) }, { mount: false, label: `${i + 1}. ${o.label}`, onDone: onDone(o.label) })
      if (o.description) b.append(h('span', { class: 'd' }, o.description))
      return b
    }), free, h('div', { class: 'cv-acts' }, send))
}

const picks = new Map()
function groupBlock(sid, pending, onDone) {
  const { questions } = pending
  const key = `${sid}:${pending.at}`
  if (!picks.has(key)) picks.set(key, questions.map(() => new Set()))
  const sel = picks.get(key)
  const frees = questions.map((_, i) => draft(`ask:${key}:${i}`, questions[i].multiSelect ? 'Autre, en plus… (facultatif)' : 'Autre réponse…', () => send))
  const answers = () => questions.map((_, i) => {
    const t = frees[i].value.trim()
    return { choices: [...sel[i]].sort((a, b) => a - b), ...(t ? { text: t } : {}) }
  })
  const send = actionButton('answerAll', () => ({ sid, answers: JSON.stringify(answers()) }), { mount: false, label: 'Envoyer les réponses',
    onDone: (r, p) => { frees.forEach((f) => { f.value = '' }); picks.delete(key); onDone(`${questions.length > 1 ? `${questions.length} réponses` : 'choix multiple'}`)(r, p) } })
  const block = (qq, i) => {
    const btns = qq.options.map((o, j) => {
      const n = j + 1
      const b = h('button', { class: `k-btn${sel[i].has(n) ? ' on' : ''}`, 'data-board-id': `pick:${i}:${n}` }, `${qq.multiSelect ? (sel[i].has(n) ? '☑' : '☐') : n + '.'} ${o.label}`)
      if (o.description) b.append(h('span', { class: 'd' }, o.description))
      b.onclick = (e) => {
        e.stopPropagation()
        if (qq.multiSelect) { sel[i].has(n) ? sel[i].delete(n) : sel[i].add(n) } else { const was = sel[i].has(n); sel[i].clear(); if (!was) { sel[i].add(n); frees[i].value = '' } }
        btns.forEach((x, k) => { const on = sel[i].has(k + 1); x.classList.toggle('on', on); if (qq.multiSelect) x.firstChild.textContent = `${on ? '☑' : '☐'} ${qq.options[k].label}` })
      }
      return b
    })

    if (!qq.multiSelect) frees[i].oninput = () => { if (frees[i].value.trim()) { sel[i].clear(); btns.forEach((x) => x.classList.remove('on')) } }
    return h('div', { class: 'qn' }, h('div', { class: 'hd' }, `${i + 1}/${questions.length} · ${qq.header ?? ''}${qq.multiSelect ? ' · plusieurs choix' : ''}`),
      h('div', { class: 'q' }, qq.question), ...btns, frees[i])
  }
  return h('div', { class: 'cv-ask', 'data-board-id': 'ask' }, ...questions.map(block), h('div', { class: 'cv-acts' }, send, cmuxButton({ mount: false })))
}

function replyBlock(sid, waiting) {

  if (waiting) return h('div', { class: 'cv-ask' }, h('div', { class: 'q' }, 'Il attend un choix que seul le terminal montre.'), cmuxButton({ mount: false }))
  const ta = draft(`reply:${sid}`, 'Répondre… (Entrée pour envoyer, Maj+Entrée pour une ligne)', () => send)
  const send = actionButton('reply', () => ({ sid, text: take(ta) }), { mount: false, label: 'Envoyer' })
  return h('div', {}, ta, h('div', { class: 'cv-acts' }, send))
}

export function renameBlock(sid) {
  const ta = draft(`rename:${sid}`, 'Renommer… (Entrée)', () => send)
  ta.rows = 1
  const send = actionButton('rename', () => ({ sid, name: take(ta) }), { mount: false, label: 'Renommer' })
  return h('div', { class: 'cv-rename', 'data-board-id': 'rename' }, ta, send)
}

export const cmuxButton = ({ mount = true } = {}) => {
  const b = actionButton('cmux', {}, { mount: false, label: 'terminal ↗' })
  if (mount) { b.classList.add('cv-cmux'); document.body.append(b) }
  return b
}

const ponts = new Map()
export function bridgeView(sid, rerender) {
  if (!ponts.has(sid)) {
    const src = source('bridge', { sid })
    let lastSeq = -1
    src.subscribe((v) => { const s = v?.seq ?? -2; if (s !== lastSeq) { lastSeq = s; if (shown === sid) rerender() } })
    ponts.set(sid, src)
  }
  shown = sid
  const src = ponts.get(sid)
  if (src.rows === null) return undefined
  return !src.meta.error && src.rows && !Array.isArray(src.rows) && src.rows.sid ? src.rows : null
}

export function pairs(view) {
  const out = []
  let prompt = ''
  for (const [i, t] of (view?.turns ?? []).entries()) {
    if (t.role === 'user') { if (prompt && view.turns[i - 1]?.role === 'user') out.push({ prompt, turn: null }); prompt = t.text; continue }
    out.push({ prompt, turn: t, end: view.turns[i + 1]?.at ?? view.updatedAt })
    prompt = ''
  }
  if (prompt) out.push({ prompt, turn: null })
  return out
}

const turnBoxes = new Map()
export function bridgeTurns(sid, view, { last = 1 } = {}) {
  if (!turnBoxes.has(sid)) turnBoxes.set(sid, { box: h('div', { class: 'cv-turns', 'data-board-id': 'turns' }), views: new Map(), subs: new SubList() })
  const { box, views, subs } = turnBoxes.get(sid)
  const ask = !!view.pending
  const shownPairs = pairs(view).slice(-last)
  const now = Date.now()
  const els = shownPairs.map((p, i) => {
    const key = p.turn ? p.turn.at : `p:${p.prompt.slice(0, 40)}`
    if (!views.has(key)) views.set(key, new LiveTurn())
    const lt = views.get(key)
    const isLast = i === shownPairs.length - 1
    lt.update(p.prompt, p.turn ?? (isLast && view.busy ? null : { at: now, done: true, blocks: [] }), { now, end: p.end, ask: ask && isLast, compact: false })
    return lt.el
  })
  const subList = subsOf(view)
  if (subList.length) els.push(subs.update(subList, now))
  if (els.length !== box.children.length || els.some((e, i) => box.children[i] !== e)) box.replaceChildren(...els)
  if (!els.length) box.replaceChildren(h('div', { class: 'cv-empty' }, 'Rien dit encore.'))
  return box
}

const bridgePicks = new Map()
function bridgeQuestion(sid, p) {
  const { questions } = p
  const key = `${sid}:${p.id}`
  if (!bridgePicks.has(key)) bridgePicks.set(key, questions.map(() => new Set()))
  const sel = bridgePicks.get(key)
  const one = questions.length === 1 && !questions[0].multiSelect
  const frees = questions.map((q, i) => draft(`pask:${key}:${i}`, one ? 'Autre réponse… (Entrée pour envoyer)' : 'Autre réponse…', () => send))
  const answers = () => JSON.stringify(Object.fromEntries(questions.map((q, i) => {
    const t = frees[i].value.trim()
    return [q.question, [...q.options.map((o) => o.label).filter((l) => sel[i].has(l)), ...(t ? [t] : [])].join(', ')]
  })))
  const sent = () => { frees.forEach((f) => { f.value = '' }); bridgePicks.delete(key) }
  const send = actionButton('bridgeAnswer', () => ({ sid, id: p.id, answers: answers() }), { mount: false, label: one ? 'Répondre' : 'Envoyer les réponses', onDone: sent })
  const block = (q, i) => {
    const btns = q.options.map((o) => {
      const on = sel[i].has(o.label)
      const b = one
        ? actionButton('bridgeAnswer', () => ({ sid, id: p.id, answers: JSON.stringify({ [q.question]: o.label }) }), { mount: false, label: o.label, onDone: sent })
        : h('button', { class: `k-btn${on ? ' on' : ''}`, 'data-board-id': `pick:${i}:${o.label}` }, `${q.multiSelect ? (on ? '☑' : '☐') : on ? '●' : '○'} ${o.label}`)
      if (o.description) b.append(h('span', { class: 'd' }, o.description))
      if (o.preview) b.append(h('span', { class: 'cv-prev' }, previewOf(o.preview)))
      if (!one) b.onclick = (e) => {
        e.stopPropagation()
        if (q.multiSelect) { sel[i].has(o.label) ? sel[i].delete(o.label) : sel[i].add(o.label) } else { const was = sel[i].has(o.label); sel[i].clear(); if (!was) { sel[i].add(o.label); frees[i].value = '' } }
        btns.forEach((x, k) => { const lab = q.options[k].label, now = sel[i].has(lab); x.classList.toggle('on', now); x.firstChild.textContent = `${q.multiSelect ? (now ? '☑' : '☐') : now ? '●' : '○'} ${lab}` })
      }
      return b
    })
    if (!q.multiSelect) frees[i].oninput = () => { if (frees[i].value.trim()) { sel[i].clear(); if (!one) btns.forEach((x, k) => { x.classList.remove('on'); x.firstChild.textContent = `○ ${q.options[k].label}` }) } }
    return h('div', { class: 'qn' }, questions.length > 1 || q.header ? h('div', { class: 'hd' }, `${questions.length > 1 ? `${i + 1}/${questions.length} · ` : ''}${q.header ?? ''}${q.multiSelect ? ' · plusieurs choix' : ''}`) : null,
      h('div', { class: 'q' }, q.question), ...btns, frees[i])
  }
  return h('div', { class: 'cv-ask', 'data-board-id': 'ask' }, ...questions.map(block), h('div', { class: 'cv-acts' }, send))
}

const what = (p) => p.summary || p.input?.command || p.input?.file_path || p.input?.url || (p.input ? JSON.stringify(p.input) : '')

function bridgePermission(sid, p) {
  return h('div', { class: 'cv-ask', 'data-board-id': 'perm' },
    h('div', { class: 'q' }, p.title || `Autoriser ${p.tool} ?`),
    what(p) ? h('pre', { class: 'cv-perm-cmd' }, short(what(p), 600)) : null,
    h('div', { class: 'cv-acts' }, actionButton('bridgeAllow', { sid, id: p.id }, { mount: false, label: 'Autoriser' }), actionButton('bridgeDeny', { sid, id: p.id }, { mount: false, label: 'Refuser' })))
}

const bridgeCards = new Map()
function bridgeCard(sid, p) {
  const key = `${sid}:${p.id}`
  if (!bridgeCards.has(key)) {
    const send = actionButton('bridgeCard', () => ({ sid, id: p.id, value: send.value }), { mount: false })
    let el
    try { el = renderCard(p.spec, (v) => { send.value = JSON.stringify(v ?? null); send.click() }) } catch (e) { el = h('div', { class: 'cv-empty' }, `carte illisible : ${e.message}`) }
    bridgeCards.set(key, h('div', { class: 'cv-card-ask', 'data-board-id': 'card' }, el))
  }
  return bridgeCards.get(key)
}

const previewOf = (s) => /^\s*</.test(s) ? frame(s) : h('pre', { class: 'cv-perm-cmd' }, short(s, 2000))
export const bridgePending = (sid, view) => !view.pending ? null : view.pending.kind === 'question' ? bridgeQuestion(sid, view.pending)
  : view.pending.kind === 'card' ? bridgeCard(sid, view.pending) : bridgePermission(sid, view.pending)

const bridgeBoxes = new Map()
export function bridgeCompose(sid, busy) {
  if (!bridgeBoxes.has(sid)) {
    const ta = draft(`psend:${sid}`, "Orienter l'agent… (Entrée pour envoyer, Maj+Entrée pour une ligne)", () => send)
    ta.rows = 1
    const grow = () => { ta.style.height = 'auto'; ta.style.height = `${Math.min(ta.scrollHeight, 240)}px` }
    ta.oninput = grow
    const send = actionButton('bridgeSend', () => ({ sid, text: take(ta) }), { mount: false, label: '↑', onDone: () => grow() })
    send.classList.add('cv-send'); send.title = 'Envoyer (Entrée)'
    const stop = actionButton('bridgeInterrupt', { sid }, { mount: false, label: '■' })
    stop.classList.add('cv-stop'); stop.title = 'Interrompre le tour'
    bridgeBoxes.set(sid, { box: h('div', { class: 'cv-compose', 'data-board-id': 'compose' }, ta, stop, send), stop })
  }
  const { box, stop } = bridgeBoxes.get(sid)
  stop.hidden = !busy
  return box
}
