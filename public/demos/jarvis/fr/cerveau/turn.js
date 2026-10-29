// Snapshot of jarvis boards/cerveau/turn.js @ 39e5c46 (comments removed, UI in French, as in Jarvis), by src/demos/jarvis/_snapshot/snapshot.mjs: do not edit.
import { render as renderCard } from './cards.js'
import { DIAMOND, SIGNS } from './icon.js'

export const ORDER = ['read', 'find', 'run', 'edit', 'web', 'agent', 'call', 'plan']
const KIND = {
  Read: 'read', NotebookRead: 'read', Grep: 'find', Glob: 'find', LS: 'find', ToolSearch: 'find',
  Bash: 'run', Edit: 'edit', MultiEdit: 'edit', Write: 'edit', NotebookEdit: 'edit',
  WebFetch: 'web', WebSearch: 'web', Agent: 'agent', Task: 'agent', TodoWrite: 'plan', Skill: 'plan', AskUserQuestion: 'ask', mcp__bridge__show: 'ask',
}
export const kindOf = (name) => KIND[name] || (/^mcp__.*(browser|playwright|chrome)/.test(name || '') ? 'web' : 'call')

export const VERB = {
  read: ['Lit', 'lu', 'lecture', 'lectures'], find: ['Cherche', 'cherché', 'recherche', 'recherches'],
  run: ['Lance', 'lancé', 'commande', 'commandes'], edit: ['Modifie', 'modifié', 'modification', 'modifications'],
  web: ['Consulte', 'consulté', 'page', 'pages'], agent: ['Délègue', 'délégué', 'sous-agent', 'sous-agents'],
  plan: ['Planifie', 'planifié', 'plan', 'plans'], call: ['Appelle', 'appelé', 'appel', 'appels'], ask: ['Demande', 'demandé', 'question', 'questions'],
}
const ICON = {
  read: '<path d="M2.5 3.5h4a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 0-1.5-1.5h-4zM13.5 3.5h-4A1.5 1.5 0 0 0 8 5v8a1.5 1.5 0 0 1 1.5-1.5h4z"/>',
  find: '<circle cx="7" cy="7" r="4.25"/><path d="m10.25 10.25 3.5 3.5"/>',
  run: '<path d="m3 4 4 4-4 4"/><path d="M8.5 12.25h5"/>',
  edit: '<path d="M3 13l.75-3.25L10.5 3l2.5 2.5-6.75 6.75z"/>',
  web: '<circle cx="8" cy="8" r="5.75"/><path d="M2.25 8h11.5M8 2.25c2.4 2.6 2.4 8.9 0 11.5M8 2.25c-2.4 2.6-2.4 8.9 0 11.5"/>',
  agent: '<path d="M8 1.75 14.25 8 8 14.25 1.75 8z"/>',
  plan: '<path d="M3 4h10M3 8h10M3 12h6"/>',
  call: '<path d="M5.5 3H3.25v10H5.5M10.5 3h2.25v10H10.5"/>',
  think: '<path d="M8 1.75v2.5M8 11.75v2.5M1.75 8h2.5M11.75 8h2.5M3.6 3.6l1.75 1.75M10.65 10.65l1.75 1.75M12.4 3.6l-1.75 1.75M5.35 10.65 3.6 12.4"/>',
  ask: '<path d="M5.75 6a2.25 2.25 0 1 1 3.1 2.1c-.55.25-.85.7-.85 1.25v.4"/><circle cx="8" cy="12.4" r=".5" fill="currentColor"/>',
  chev: '<path d="m6 4 4 4-4 4"/>',
}
export const svg = (k, cls = 't-ic') => `<svg class="${cls}" viewBox="0 0 16 16" aria-hidden="true">${ICON[k] || ICON.call}</svg>`

export const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const mmss = (ms) => { const s = Math.max(0, Math.floor(ms / 1000)); return `${String((s / 60) | 0).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}` }
export const human = (ms) => { const s = Math.round(ms / 1000); return s < 60 ? `${s} s` : `${(s / 60) | 0} min ${String(s % 60).padStart(2, '0')}` }
const base = (p) => String(p || '').replace(/\/+$/, '').split('/').pop()
const plural = (k, n) => `${n} ${VERB[k][n > 1 ? 3 : 2]}`

const ANNOUNCE = /^(je |j'|on |nous |checking|check |let me|now\b|maintenant|ensuite|puis |d'abord|update |i'll|i will|i'm |next\b|edits? |vérifi|reste à|voyons|place à|passons|go\b|ok\b|bon\b|parfait)/i
export function factOf(t) {
  const parts = String(t || '').replace(/\s+/g, ' ').trim().split(/(?<=[.!?])\s+|\s+;\s+|\s*;\s+/)
  const keep = parts.filter((p) => p && !ANNOUNCE.test(p.trim()) && !/[:…]\s*$/.test(p.trim()))
  return keep.length ? keep.join(' ').replace(/\s*;\s*$/, '') : null
}
const firstSentence = (t) => { const s = String(t || '').replace(/\s+/g, ' ').trim(); const m = s.match(/^.{20,}?[.!?](?=\s|$)/); return m ? m[0] : s }

export const isReport = (t) => { const s = String(t || ''); return s.length >= 250 || /\n\s*([-*•]\s|\d+[.)]\s|\||#{1,3}\s)/.test(s) }

export function inline(s) {
  let h = esc(s)
  h = h.replace(/`([^`]+)`/g, '<code>$1</code>')
  h = h.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  h = h.replace(/(^|[\s(«])\*([^*\s][^*]*?)\*(?=[\s,.;:!?)»]|$)/g, '$1<em>$2</em>')
  h = h.replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
  return h
}
export function md(src) {
  const lines = String(src || '').replace(/\r/g, '').split('\n')
  let out = '', list = null, para = [], fence = null
  const flushP = () => { if (para.length) { out += `<p>${para.map(inline).join('<br>')}</p>`; para = [] } }
  const flushL = () => { if (list) { out += `</${list}>`; list = null } }
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i]
    if (l.trimStart().startsWith('```')) { if (fence) { out += `<pre>${esc(fence.join('\n'))}</pre>`; fence = null } else { flushP(); flushL(); fence = [] } continue }
    if (fence) { fence.push(l); continue }
    if (/^\s*\|.*\|\s*$/.test(l) && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1] || '')) {
      flushP(); flushL()
      const row = (x) => x.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim())
      const head = row(l); i++
      let body = ''
      while (i + 1 < lines.length && /^\s*\|.*\|\s*$/.test(lines[i + 1])) { i++; body += `<tr>${row(lines[i]).map((c) => `<td>${inline(c)}</td>`).join('')}</tr>` }
      out += `<table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table>`
      continue
    }
    const ul = l.match(/^\s*[-*•]\s+(.*)$/), ol = l.match(/^\s*\d+[.)]\s+(.*)$/)
    if (ul || ol) {
      flushP()
      const want = ul ? 'ul' : 'ol'
      if (list !== want) { flushL(); out += `<${want}>`; list = want }
      const txt = (ul || ol)[1]
      const mark = txt.match(/^(✅|⚠️|❌|👉|❓)\s*/)
      out += mark ? `<li class="st st-${{ '✅': 'ok', '⚠️': 'warn', '❌': 'ko', '👉': 'next', '❓': 'ask' }[mark[1]]}">${inline(txt.slice(mark[0].length))}</li>` : `<li>${inline(txt)}</li>`
      continue
    }
    const hd = l.match(/^#{1,4}\s+(.*)/)
    if (hd) { flushP(); flushL(); out += `<h4>${inline(hd[1])}</h4>`; continue }
    if (!l.trim()) { flushP(); flushL(); continue }
    flushL(); para.push(l)
  }
  if (fence) out += `<pre>${esc(fence.join('\n'))}</pre>`
  flushP(); flushL()
  return out
}

const CARD_FENCE = /```jarvis-card[^\n]*\n([\s\S]*?)```/g
export function cardsOf(text) {
  const cards = []
  const rest = String(text || '').replace(CARD_FENCE, (all, json) => {
    try { const spec = JSON.parse(json); if (!spec || typeof spec !== 'object' || !spec.kind) return all; cards.push(spec); return `\n\n⟦card:${cards.length - 1}⟧\n\n` } catch { return all }
  })
  return { text: rest, cards }
}

const hideCards = (t) => String(t || '').replace(/```jarvis-card[\s\S]*?(```|$)/g, '▦ carte…')

export function splitFinal(text) {
  const parts = String(text || '').trim().split(/\n\s*\n/)
  let tail = null
  const last = parts[parts.length - 1] || ''
  const lastLines = last.split('\n')
  const tl = lastLines[lastLines.length - 1]
  const m = tl && tl.trim().match(/^(❓|👉|✅)\s*(.*)$/)
  if (m && parts.length > 1) {
    tail = { mark: m[1], text: m[2] }
    lastLines.pop()
    if (lastLines.join('').trim()) parts[parts.length - 1] = lastLines.join('\n'); else parts.pop()
  } else if (parts.length > 1 && /\?\s*$/.test(tl || '') && !/^\s*([-*•]\s|\d+[.)]\s)/.test(tl)) {
    const sents = tl.trim().split(/(?<=[.!])\s+/)
    tail = { mark: '❓', text: sents.pop() }
    lastLines[lastLines.length - 1] = sents.join(' ')
    if (lastLines.join('').trim()) parts[parts.length - 1] = lastLines.join('\n'); else parts.pop()
  }
  const head = parts.shift() || ''
  return { head, body: parts.join('\n\n'), tail }
}

export function turnState(turn, now = Date.now(), seen = new Map(), end = now) {
  const blocks = turn?.blocks ?? []
  const done = !!turn?.done
  const st = { done, ms: done ? (turn.ms ?? Math.max(0, end - turn.at)) : Math.max(0, now - (turn?.at ?? now)),
    tally: {}, tools: 0, files: [], facts: [], now: null, act: null, final: '', trace: [], reports: [] }
  const texts = blocks.map((b, i) => (b.type === 'text' && b.text.trim() ? i : -1)).filter((i) => i >= 0)
  const finalAt = done && texts.length ? texts[texts.length - 1] : -1
  if (finalAt >= 0) st.final = blocks[finalAt].text
  let group = null
  const flush = () => { if (group) { st.trace.push(group); group = null } }
  blocks.forEach((b, i) => {
    if (b.type === 'tool') {
      const k = kindOf(b.name)
      if (k === 'ask') return
      st.tally[k] = (st.tally[k] || 0) + 1
      st.tools++
      if (k === 'edit' && b.summary) { const f = base(b.summary); if (f && !st.files.includes(f)) st.files.push(f) }
      const what = b.summary || b.name
      if (group && group.k === k) group.items.push(what); else { flush(); group = { type: 'tools', k, items: [what] } }
    } else if (b.type === 'text' && i !== finalAt && b.text.trim()) {
      flush()
      st.trace.push({ type: factOf(b.text) ? 'fact' : 'say', text: b.text })
      if (isReport(b.text)) st.reports.push(b.text)
    }
  })
  flush()
  if (!done) {
    const last = texts[texts.length - 1]
    for (const i of texts) if (i !== last) { const f = factOf(blocks[i].text); if (f) st.facts.push(f) }
    st.facts = st.facts.slice(-3)
    const tip = blocks[blocks.length - 1]

    if (last != null && last === blocks.length - 1) st.now = { text: blocks[last].text, streaming: !blocks[last].done }
    else if (last != null && last >= 0 && factOf(blocks[last].text)) st.facts = [...st.facts, factOf(blocks[last].text)].slice(-3)
    const since = (key) => seen.get(key) ?? now
    if (tip?.type === 'tool' && !tip.done) st.act = { k: kindOf(tip.name), name: tip.name, summary: tip.summary || '', ms: now - since(`tool:${tip.id}`) }
    else if (tip?.type === 'thinking' && !tip.done) st.act = { k: 'think', ms: now - since(`think:${blocks.length - 1}`) }
    else if (!tip || tip.type !== 'text') st.act = { k: 'think', ms: tip ? now - since(`after:${blocks.length - 1}`) : st.ms }
  }
  return st
}

const traceHTML = (rows) => rows.map((r) => {
  if (r.type === 'tools') {
    const n = r.items.length
    const what = r.k === 'run' || r.k === 'call' || r.k === 'agent' ? r.items.map(esc).join(' · ') : r.items.map((x) => esc(base(x) || x)).join(' · ')
    return `<div class="tr tr-tool">${svg(r.k)}<span class="tr-v">${VERB[r.k][1]}${n > 1 ? ` ${n}` : ''}</span><span class="tr-w">${what}</span></div>`
  }
  return `<div class="tr tr-${r.type}"><span class="tr-dot"></span><span>${inline(r.text)}</span></div>`
}).join('')

const tallyHTML = (st, cls) => ORDER.filter((k) => st.tally[k]).map((k) => `<span class="tl" data-k="${k}" title="${plural(k, st.tally[k])}">${svg(k)}${cls ? `<b>${st.tally[k]}</b>` : st.tally[k]}</span>`).join('')

function finalHTML(st, { ask = false } = {}) {
  const f = splitFinal(cardsOf(st.final).text)
  const bodyLines = f.body.split('\n').filter((x) => x.trim()).length
  const long = bodyLines > 9
  const head = f.head.replace(/^\s*(✅|👉)\s*/, '')
  const rep = st.reports.map((t) => `<details class="c-report"${t.length > st.final.length ? ' open' : ''}><summary>rapport d'étape · ${t.length} car. · ${esc(firstSentence(t).slice(0, 90))}</summary><div class="md">${md(t)}</div></details>`).join('')
  return rep + (head ? `<div class="c-head md">${md(head)}</div>` : '') +
    (f.body ? `<div class="c-body md${long ? ' long' : ''}">${md(f.body)}</div>${long ? `<button class="c-more">détail · ${bodyLines} lignes</button>` : ''}` : '') +
    (f.tail && !(ask && f.tail.mark === '❓') ? `<div class="c-tail c-${{ '❓': 'ask', '👉': 'next', '✅': 'ok' }[f.tail.mark]}"><span class="c-mark">${f.tail.mark}</span><span>${inline(f.tail.text)}</span></div>` : '')
}

export function said(t) {
  const s = String(t ?? '')
  const sum = s.match(/<task-notification>[\s\S]*?<summary>([\s\S]*?)<\/summary>/)
  if (sum) return `⏎ ${sum[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&gt;/g, '>').replace(/&lt;/g, '<').trim()}`
  return s.replace(/<(system-reminder|command-[a-z]+|local-command-stdout)>[\s\S]*?<\/\1>/g, ' ').replace(/\s+/g, ' ').trim()
}

export class LiveTurn {
  constructor() {
    this.seen = new Map()
    this.cache = {}
    this.expanded = false
    const el = document.createElement('div')
    el.className = 'turn'
    el.innerHTML = `
      <div class="t-prompt"><span class="t-me">toi</span><span class="t-ptext"></span><span class="t-clock"><span class="t-dot"></span><span class="t-time"></span></span></div>
      <div class="t-sum" role="button" tabindex="0" aria-expanded="false"><span class="t-sum-in">${svg('chev', 't-ic chev')}<span class="t-sum-txt"></span><span class="t-sum-tally"></span></span></div>
      <div class="t-fold"><div><div class="t-trace"></div></div></div>
      <div class="t-live"><div class="t-live-in">
        <div class="t-facts"></div>
        <div class="t-now md"></div>
        <div class="t-act"><span class="t-act-ic"></span><span class="t-act-v shimmer"></span><span class="t-act-w"></span></div>
        <div class="t-tally"></div>
        <div class="t-files"></div>
      </div></div>
      <div class="t-final"><div class="t-final-in"></div></div>`
    this.el = el
    this.$ = (s) => el.querySelector(s)
    const sum = this.$('.t-sum')
    const toggle = (e) => { e.stopPropagation(); if (!this.cache.done) return; this.expanded = !this.expanded; el.classList.toggle('expanded', this.expanded); sum.setAttribute('aria-expanded', String(this.expanded)) }
    sum.addEventListener('click', toggle)
    sum.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(e) } })
    el.addEventListener('click', (e) => { const more = e.target.closest('.c-more'); if (more) { e.stopPropagation(); this.$('.c-body')?.classList.remove('long'); more.remove() } })
  }
  set(sel, key, html) { if (this.cache[key] === html) return false; this.cache[key] = html; this.$(sel).innerHTML = html; return true }

  mountCards(final) {
    const { cards } = cardsOf(final)
    if (!cards.length) return
    for (const p of this.$('.t-final-in').querySelectorAll('p')) {
      const m = p.textContent.trim().match(/^⟦card:(\d+)⟧$/)
      if (m && cards[+m[1]]) { try { p.replaceWith(renderCard(cards[+m[1]])) } catch (e) { p.textContent = `carte illisible : ${e.message}` } }
    }
  }

  update(prompt, turn, { now = Date.now(), end = now, ask = false, compact = false } = {}) {
    const blocks = turn?.blocks ?? []
    blocks.forEach((b, i) => { const k = b.type === 'tool' ? `tool:${b.id}` : `${b.type === 'thinking' ? 'think' : 'text'}:${i}`; if (!this.seen.has(k)) this.seen.set(k, now) })
    const tipKey = `after:${blocks.length - 1}`
    if (!this.seen.has(tipKey) && blocks.at(-1)?.done) this.seen.set(tipKey, now)
    const st = turnState(turn ?? { at: now, done: false, blocks: [] }, now, this.seen, end)
    const el = this.el
    el.classList.toggle('compact', compact)
    el.dataset.state = ask ? 'ask' : st.done ? 'done' : 'run'
    prompt = said(prompt)
    if (this.cache.prompt !== prompt) { this.cache.prompt = prompt; this.$('.t-ptext').textContent = prompt || ''; this.$('.t-ptext').title = prompt || ''; this.$('.t-me').hidden = !prompt || prompt.startsWith('⏎') }
    this.set('.t-time', 'time', st.done ? human(st.ms) : mmss(st.ms))
    if (this.cache.done !== st.done) {
      this.cache.done = st.done
      el.classList.toggle('done', st.done)
      if (!st.done) { this.expanded = false; el.classList.remove('expanded') }
    }
    const files = st.files.length
    this.set('.t-sum-txt', 'sum', `travaillé ${human(st.ms)} · ${st.tools} outil${st.tools > 1 ? 's' : ''}${files ? ` · ${files} fichier${files > 1 ? 's' : ''} modifié${files > 1 ? 's' : ''}` : ''}`)
    this.set('.t-sum-tally', 'sumt', tallyHTML(st, false))
    if (st.done) {
      this.set('.t-trace', 'trace', traceHTML(st.trace))
      if (this.set('.t-final-in', 'final', finalHTML(st, { ask }))) this.mountCards(st.final)
      this.set('.t-now', 'now', '')
      return st
    }
    this.set('.t-final-in', 'final', '')
    this.set('.t-facts', 'facts', st.facts.map((f, i) => `<div class="fact" style="--age:${st.facts.length - 1 - i}">${inline(f)}</div>`).join(''))
    this.set('.t-now', 'now', st.now ? md(hideCards(st.now.text)) + (st.now.streaming ? '<span class="caret"></span>' : '') : '')
    let ic = '', v = '', w = ''
    const a = st.act
    if (a?.k === 'think') { ic = svg('think'); v = 'Réfléchit'; w = a.ms >= 2000 ? human(a.ms) : '' }
    else if (a) { ic = svg(a.k); v = VERB[a.k][0]; w = a.k === 'read' || a.k === 'edit' ? base(a.summary) : a.summary; if (a.ms > 8000) w += `  · ${human(a.ms)}` }
    else if (st.now?.streaming) { ic = svg('edit'); v = 'Écrit' }
    else if (st.now) { ic = svg('think'); v = 'Réfléchit' }
    this.set('.t-act-ic', 'aic', ic)
    this.set('.t-act-v', 'av', esc(v))
    this.set('.t-act-w', 'aw', esc(w))
    if (this.cache.tallyN !== st.tools) {
      const k = a?.k
      this.cache.tallyN = st.tools
      this.$('.t-tally').innerHTML = tallyHTML(st, true)
      const t = k && this.$(`.t-tally .tl[data-k="${k}"]`)
      if (t) { t.classList.remove('bump'); void t.offsetWidth; t.classList.add('bump') }
    }
    this.set('.t-files', 'files', st.files.map((f) => `<span class="chip">${svg('edit')}${esc(f)}</span>`).join(''))
    return st
  }
}

export function subsOf(view) {
  const turns = (view?.turns ?? []).filter((t) => t.role === 'assistant')
  const of = (t) => t.blocks.filter((b) => b.type === 'tool' && b.sub)
  const last = [...turns].reverse().find((t) => of(t).length)
  const out = []
  for (const t of turns) for (const b of of(t)) if (t === last || b.sub.live > 0) out.push({ id: b.id, label: b.summary || b.name, sub: b.sub })
  return out
}

export function subLine(sub) {
  if (sub.state !== 'run') return sub.answer ? firstSentence(sub.answer) : sub.state === 'error' ? 'interrompu' : 'fini'
  const t = sub.tools[sub.tools.length - 1]
  if (!t) return 'Démarre'
  const k = kindOf(t.name)
  const what = k === 'read' || k === 'edit' ? base(t.summary) : t.summary
  return `${VERB[k]?.[t.done ? 1 : 0] ?? t.name} ${what}`.trim()
}

const signSvg = (m) => (SIGNS[m] ?? []).map((p) => p.fill ? `<path class="sf" d="${p.fill}"/>` : `<path class="ss" d="${p.stroke}" stroke-width="${p.w}"/>`).join('')
const subIcon = (state) => `<svg class="sa-ico ${state}" viewBox="-16 -16 32 32" width="24" height="24" aria-hidden="true">` +
  (state === 'run' ? `<path class="body" d="${DIAMOND}"/>${signSvg('run')}` : `<path class="ring" d="${DIAMOND}"/>${signSvg(state === 'done' ? 'done' : 'down')}`) + '</svg>'

export class SubList {
  constructor() {
    this.open = new Set()
    this.cache = ''
    this.el = document.createElement('div')
    this.el.className = 'turn subs'
    this.el.addEventListener('click', (e) => {
      const row = e.target.closest('.sa-row')
      if (!row || e.target.closest('.sa-more')) return
      e.stopPropagation()
      const id = row.dataset.id
      if (this.open.has(id)) this.open.delete(id); else this.open.add(id)
      this.cache = ''
      this.update(this.subs ?? [], this.now)
    })
    this.el.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.sa-row')) { e.preventDefault(); e.target.click() } })
  }
  update(subs, now = Date.now()) {
    this.subs = subs
    this.now = now
    this.el.hidden = !subs.length
    const run = subs.filter((x) => x.sub.state === 'run').length
    const head = `<div class="sa-head">${svg('agent')}<span>${subs.length} sous-agent${subs.length > 1 ? 's' : ''}</span>` +
      `<span class="sa-count">${run ? `${run} en cours · ` : ''}${subs.length - run} fini${subs.length - run > 1 ? 's' : ''}</span></div>`
    const rows = subs.map(({ id, label, sub }) => {
      const ms = sub.state === 'run' ? Math.max(0, now - sub.at) : sub.ms ?? 0
      const open = this.open.has(id)
      const detail = !open ? '' : `<div class="sa-detail">` +
        traceHTML(turnState({ at: sub.at, done: true, ms, blocks: sub.tools.map((t) => ({ type: 'tool', id: t.id, name: t.name, summary: t.summary, done: t.done })) }).trace) +
        (sub.n > sub.tools.length ? `<div class="tr tr-say"><span class="tr-dot"></span><span>… ${sub.n - sub.tools.length} outils plus tôt</span></div>` : '') +
        (sub.answer ? `<div class="sa-answer md">${md(sub.answer)}</div>` : '') + '</div>'
      return `<div class="sa-row${open ? ' open' : ''}" data-id="${esc(id)}" data-state="${sub.state}" role="button" tabindex="0">` +
        `${subIcon(sub.state)}<span class="sa-name">${esc(label)}</span><span class="sa-line">${esc(subLine(sub))}</span>` +
        `<span class="sa-meta">${sub.n} outil${sub.n > 1 ? 's' : ''} · ${human(ms)}</span></div>${detail}`
    }).join('')
    const html = head + rows
    if (html !== this.cache) { this.cache = html; this.el.innerHTML = html }
    return this.el
  }
}

export const TURN_CSS = `
.turn { --ease: cubic-bezier(.2, .8, .2, 1); position: relative; color: var(--cv-ink2); font: 13px/1.5 -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif; }
.turn [hidden] { display: none !important; }
.turn + .turn { margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--cv-line); }
.turn .t-ic { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; flex: none; }
.turn .t-prompt { display: flex; gap: 8px; align-items: baseline; font-size: 12.5px; color: var(--cv-mute); min-width: 0; }
.turn .t-me { font: 500 10px/1 var(--cv-mono); color: var(--cv-faint); border: 1px solid var(--cv-edge); border-radius: 4px; padding: 2px 5px; flex: none; }
.turn .t-ptext { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1; min-width: 0; }
.turn .t-clock { display: flex; align-items: center; gap: 6px; font: 500 11px/1 var(--cv-mono); color: var(--cv-soft); font-variant-numeric: tabular-nums; flex: none; }
.turn .t-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--cv-live); animation: t-ping 1.8s var(--ease) infinite; }
.turn.done .t-dot { background: var(--cv-ok); animation: none; }
.turn[data-state="ask"] .t-dot { background: var(--cv-amber); }
.turn .t-sum, .turn .t-fold, .turn .t-live, .turn .t-final { display: grid; transition: grid-template-rows .5s var(--ease), opacity .4s var(--ease), margin .5s var(--ease); }
.turn .t-sum > *, .turn .t-fold > *, .turn .t-live > *, .turn .t-final > * { overflow: hidden; min-height: 0; }
.turn .t-live { grid-template-rows: 1fr; opacity: 1; margin-top: 10px; }
.turn.done .t-live { grid-template-rows: 0fr; opacity: 0; margin-top: 0; }
.turn .t-sum { grid-template-rows: 0fr; opacity: 0; margin-top: 0; cursor: pointer; }
.turn.done .t-sum { grid-template-rows: 1fr; opacity: 1; margin-top: 8px; }
.turn .t-fold { grid-template-rows: 0fr; opacity: 0; }
.turn.expanded .t-fold { grid-template-rows: 1fr; opacity: 1; }
.turn .t-final { grid-template-rows: 0fr; opacity: 0; }
.turn.done .t-final { grid-template-rows: 1fr; opacity: 1; transition-delay: .12s; }
.turn .t-sum-in { display: flex; align-items: center; gap: 8px; padding: 5px 0; font: 11.5px var(--cv-mono); color: var(--cv-mute); border-bottom: 1px solid var(--cv-line); }
.turn .t-sum:hover .t-sum-in { color: var(--cv-ink2); }
.turn .t-sum .chev { width: 12px; height: 12px; transition: transform .25s var(--ease); }
.turn.expanded .t-sum .chev { transform: rotate(90deg); }
.turn .t-sum-txt { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.turn .t-sum-tally { display: flex; gap: 8px; flex: none; }
.turn .t-sum-tally .tl { display: inline-flex; align-items: center; gap: 3px; color: var(--cv-faint); }
.turn .t-sum-tally .t-ic { width: 12px; height: 12px; }
.turn .t-trace { max-height: 300px; overflow: auto; padding: 8px 0 4px; display: grid; gap: 3px; overscroll-behavior: contain; }
.turn .tr { display: grid; grid-template-columns: 16px auto 1fr; gap: 8px; align-items: baseline; font-size: 12px; color: var(--cv-mute); }
.turn .tr .t-ic { width: 12px; height: 12px; transform: translateY(2px); }
.turn .tr-v { font: 11px var(--cv-mono); color: var(--cv-soft); white-space: nowrap; }
.turn .tr-w { font: 11px var(--cv-mono); color: var(--cv-faint); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.turn .tr-say, .turn .tr-fact { grid-template-columns: 16px 1fr; }
.turn .tr-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--cv-faint); justify-self: center; transform: translateY(-2px); }
.turn .tr-fact { color: var(--cv-soft); }
.turn .tr-fact .tr-dot { background: var(--cv-live); opacity: .6; }
.turn .t-live-in { display: grid; gap: 9px; }
.turn .t-facts { display: grid; gap: 4px; }
.turn .t-facts:empty, .turn .t-now:empty, .turn .t-tally:empty, .turn .t-files:empty { display: none; }
.turn .fact { position: relative; padding-left: 14px; font-size: 12.5px; line-height: 1.45; color: var(--cv-soft); opacity: calc(1 - var(--age) * .28); animation: t-in .45s var(--ease) both; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.turn .fact::before { content: ""; position: absolute; left: 2px; top: .62em; width: 5px; height: 5px; border-radius: 50%; background: var(--cv-live); opacity: .7; }
.turn .t-now { font-size: 13.5px; line-height: 1.55; color: var(--cv-ink); max-height: 260px; overflow: hidden; display: flex; flex-direction: column; justify-content: flex-end; mask-image: linear-gradient(to top, #000 calc(100% - 40px), transparent); -webkit-mask-image: linear-gradient(to top, #000 calc(100% - 40px), transparent); }
.turn .caret { display: inline-block; width: 7px; height: 1.05em; margin-left: 2px; vertical-align: -2px; background: var(--cv-live); animation: t-blink 1s steps(1) infinite; border-radius: 1px; }
.turn .t-act { display: flex; align-items: center; gap: 8px; font: 12px/1.3 var(--cv-mono); min-width: 0; }
.turn .t-act-ic { color: var(--cv-live); display: grid; }
.turn .t-act-v { white-space: nowrap; font-weight: 500; }
.turn .t-act-w { color: var(--cv-mute); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.turn .shimmer { background: linear-gradient(90deg, var(--cv-soft) 0%, var(--cv-soft) 35%, #fff 50%, var(--cv-soft) 65%, var(--cv-soft) 100%); background-size: 240% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: t-shimmer 1.9s linear infinite; }
.turn .t-tally, .turn .t-files { display: flex; flex-wrap: wrap; gap: 6px; }
.turn .t-tally .tl { display: inline-flex; align-items: center; gap: 5px; font: 11px/1 var(--cv-mono); color: var(--cv-soft); border: 1px solid var(--cv-edge); border-radius: 999px; padding: 4px 8px 4px 7px; }
.turn .t-tally .tl b { font-weight: 500; color: var(--cv-ink); font-variant-numeric: tabular-nums; }
.turn .t-tally .t-ic { width: 12px; height: 12px; }
.turn .t-tally .tl.bump { animation: t-bump .5s var(--ease); border-color: rgba(94, 225, 240, .5); }
.turn .chip { display: inline-flex; align-items: center; gap: 5px; font: 11px/1 var(--cv-mono); color: var(--cv-ink2); background: var(--cv-hover); border-radius: 5px; padding: 4px 7px; animation: t-in .4s var(--ease) both; }
.turn .chip .t-ic { width: 11px; height: 11px; color: var(--cv-ok); }
.turn .t-final-in { padding-top: 10px; }
.turn .md p { margin: 0 0 8px; }
.turn .md p:last-child { margin-bottom: 0; }
.turn .md ul, .turn .md ol { margin: 0 0 8px; padding-left: 18px; }
.turn .md li { margin: 3px 0; }
.turn .md h4 { margin: 8px 0 4px; font-size: 13px; color: var(--cv-ink); }
.turn .md strong { color: var(--cv-ink); font-weight: 600; }
.turn .md a { color: var(--cv-amber); }
.turn .md code { font: 11px var(--cv-mono); background: var(--cv-hover); padding: 1px 4px; border-radius: 4px; }
.turn .md pre { font: 11px var(--cv-mono); background: var(--cv-field); padding: 6px 8px; border-radius: 6px; overflow: auto; }
.turn .md table { border-collapse: collapse; font-size: 12px; margin: 0 0 8px; }
.turn .md th, .turn .md td { border-bottom: 1px solid var(--cv-line); padding: 3px 10px 3px 0; text-align: left; }
.turn .md li.st { list-style: none; position: relative; margin-left: -16px; padding-left: 20px; }
.turn .md li.st::before { content: ""; position: absolute; left: 3px; top: .5em; width: 8px; height: 8px; border-radius: 2px; transform: rotate(45deg); background: var(--m); }
.turn .st-ok { --m: var(--cv-ok); } .turn .st-warn { --m: var(--cv-amber); } .turn .st-ko { --m: var(--cv-ko); } .turn .st-next { --m: var(--cv-soft); } .turn .st-ask { --m: var(--cv-amber); }
.turn .c-head { font-size: 14.5px; line-height: 1.5; color: var(--cv-ink); font-weight: 500; }
.turn.done .c-head { animation: t-settle .9s var(--ease) both; }
.turn .c-body { margin-top: 8px; font-size: 13px; color: var(--cv-soft); }
.turn .c-body.long { max-height: 9.5em; overflow: hidden; mask-image: linear-gradient(to bottom, #000 55%, transparent); -webkit-mask-image: linear-gradient(to bottom, #000 55%, transparent); }
.turn .c-more { margin-top: 4px; border: 0; background: none; color: var(--cv-mute); font: 11.5px var(--cv-mono); cursor: pointer; padding: 2px 0; }
.turn .c-more:hover { color: var(--cv-ink); }
.turn .c-tail { display: grid; grid-template-columns: 22px 1fr; gap: 6px; align-items: baseline; margin-top: 10px; padding: 8px 10px; border-radius: 9px; font-size: 13.5px; color: var(--cv-ink); background: var(--cv-hover); }
.turn .c-tail.c-ask { background: var(--cv-amber-bg); box-shadow: inset 2px 0 0 var(--cv-amber); }
.turn .c-tail.c-ok { box-shadow: inset 2px 0 0 var(--cv-ok); }
.turn .c-tail.c-next { box-shadow: inset 2px 0 0 var(--cv-faint); }
.turn .c-report { margin: 0 0 10px; border-left: 2px solid var(--cv-live); padding: 2px 0 2px 10px; font-size: 12.5px; color: var(--cv-ink2); }
.turn .c-report summary { cursor: pointer; list-style: none; font: 11px var(--cv-mono); color: var(--cv-mute); margin-bottom: 4px; }
.turn .c-report summary::-webkit-details-marker { display: none; }
.turn .c-report .md { max-height: 260px; overflow: auto; }
.turn.compact .t-facts, .turn.compact .t-tally, .turn.compact .t-files, .turn.compact .c-body, .turn.compact .c-more, .turn.compact .c-report { display: none; }
.turn.compact .t-now { max-height: 7.8em; }
.turn.subs { margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--cv-line); display: grid; gap: 2px; }
.turn .sa-head { display: flex; align-items: center; gap: 8px; font: 11.5px var(--cv-mono); color: var(--cv-mute); padding-bottom: 4px; }
.turn .sa-count { margin-left: auto; color: var(--cv-faint); }
.turn .sa-row { display: grid; grid-template-columns: 24px minmax(0, max-content) minmax(0, 1fr) auto; gap: 10px; align-items: center; padding: 3px 4px; border-radius: 6px; cursor: pointer; }
.turn .sa-row:hover, .turn .sa-row.open { background: var(--cv-hover); }
.turn .sa-name { font-size: 12.5px; color: var(--cv-ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 220px; }
.turn .sa-line { font: 11.5px var(--cv-mono); color: var(--cv-mute); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.turn .sa-row[data-state="run"] .sa-line { color: var(--cv-soft); }
.turn .sa-meta { font: 11px var(--cv-mono); color: var(--cv-faint); white-space: nowrap; font-variant-numeric: tabular-nums; }
.turn .sa-ico { overflow: visible; --c: var(--cv-live); }
.turn .sa-ico.done { --c: var(--cv-ok); } .turn .sa-ico.error { --c: var(--cv-ko); }
.turn .sa-ico .body { fill: var(--c); } .turn .sa-ico .ring { fill: none; stroke: var(--c); stroke-width: 1.6; }
.turn .sa-ico.run { filter: drop-shadow(0 0 3px var(--c)); animation: t-breathe 1.8s var(--ease) infinite; }
.turn .sa-ico .sf { stroke: none; fill: var(--c); } .turn .sa-ico .ss { fill: none; stroke: var(--c); stroke-linecap: round; stroke-linejoin: round; }
.turn .sa-ico.run .sf { fill: var(--cv-bg); }
.turn .sa-detail { margin: 2px 0 8px 34px; padding-left: 10px; border-left: 1px solid var(--cv-line); display: grid; gap: 3px; }
.turn .sa-answer { margin-top: 6px; font-size: 12.5px; color: var(--cv-ink2); max-height: 320px; overflow: auto; }
@keyframes t-breathe { 50% { opacity: .6; } }
@keyframes t-ping { 0% { box-shadow: 0 0 0 0 rgba(94, 225, 240, .55); } 70%, 100% { box-shadow: 0 0 0 7px rgba(94, 225, 240, 0); } }
@keyframes t-blink { 50% { opacity: 0; } }
@keyframes t-shimmer { from { background-position: 120% 0; } to { background-position: -120% 0; } }
@keyframes t-bump { 0% { transform: scale(1); } 35% { transform: scale(1.12); } 100% { transform: scale(1); } }
@keyframes t-in { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: none; } }
@keyframes t-settle { 0% { background: rgba(61, 220, 151, .10); box-shadow: 0 0 0 6px rgba(61, 220, 151, .10); border-radius: 6px; } 100% { background: transparent; box-shadow: 0 0 0 6px transparent; } }
@media (prefers-reduced-motion: reduce) { .turn *, .turn { animation-duration: .001ms !important; animation-iteration-count: 1 !important; transition-duration: .001ms !important; } }
`
