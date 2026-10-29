// Snapshot of jarvis tools/board-cli/kit/kit.js @ 39e5c46 (comments removed, UI in French, as in Jarvis), by src/demos/jarvis/_snapshot/snapshot.mjs: do not edit.
/* eslint-disable */
let ctx = null
const stack = []
const sources = new Map()
const tables = []
const mikados = []
const listeners = { current: new Set(), selected: new Set(), jobs: new Set(), notes: new Set(), acted: new Set() }
let review = null
let jobState = {}
let notes = null

const THEME_KEY = 'board-theme'
const validTheme = (theme) => theme === 'dark' || theme === 'light'
function savedTheme() {
  try { return localStorage.getItem(THEME_KEY) } catch { return null }
}
function systemTheme() { return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light' }
function currentTheme() { return validTheme(document.documentElement.dataset.theme) ? document.documentElement.dataset.theme : systemTheme() }
export function applyTheme(defaultTheme) {
  const theme = validTheme(savedTheme()) ? savedTheme() : validTheme(defaultTheme) ? defaultTheme : null
  if (theme) document.documentElement.dataset.theme = theme
  else delete document.documentElement.dataset.theme
  return currentTheme()
}
export function themeToggle(defaultTheme, { onChange } = {}) {
  applyTheme(defaultTheme)
  const button = h('button', { class: 'k-btn k-theme-toggle', type: 'button' })
  const update = () => {
    const theme = currentTheme()
    const next = theme === 'dark' ? 'light' : 'dark'
    button.replaceChildren(h('span', { class: 'k-theme-icon', 'aria-hidden': 'true' }, theme === 'dark' ? '☾' : '☀'))
    button.title = `Passer en mode ${next === 'dark' ? 'sombre' : 'clair'}`
    button.setAttribute('aria-label', `Thème ${theme === 'dark' ? 'sombre' : 'clair'}, passer en ${next === 'dark' ? 'sombre' : 'clair'}`)
    button.setAttribute('aria-pressed', theme === 'dark')
  }
  button.onclick = () => {
    const theme = currentTheme() === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem(THEME_KEY, theme) } catch {}
    update()
    onChange?.(theme)
  }
  update()
  return button
}

export function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag)
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue
    if (k === 'class') el.className = v

    else if (k === 'style' && typeof v === 'object') for (const [p, x] of Object.entries(v)) p.startsWith('--') ? el.style.setProperty(p, x) : (el.style[p] = x)
    else if (k.startsWith('on')) listen(el, k.slice(2), v)
    else if (k === 'html') el.innerHTML = v
    else el.setAttribute(k, v === true ? '' : v)
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid instanceof Node ? kid : String(kid))
  return el
}

function listen(el, type, fn) {
  const m = (el.__on ||= {})
  if (!(type in m)) el.addEventListener(type, (e) => el.__on[type]?.(e))
  m[type] = fn
}

export function morph(el, ...kids) {
  patchKids(el, kids.flat().filter((k) => k != null && k !== false && k !== '').map((k) => (k instanceof Node ? k : document.createTextNode(String(k)))))
}
const FIELDS = new Set(['INPUT', 'TEXTAREA', 'SELECT'])
const OPAQUE = new Set(['BUTTON', 'INPUT', 'TEXTAREA', 'SELECT', 'CANVAS', 'IFRAME', 'VIDEO', 'AUDIO'])
const ON_PROPS = ['onclick', 'ondblclick', 'onmousedown', 'onmouseup', 'onmouseenter', 'onmouseleave', 'onmouseover', 'onmouseout', 'onmousemove', 'onpointerdown', 'onpointerup', 'onpointerenter', 'onpointerleave', 'onkeydown', 'onkeyup', 'oninput', 'onchange', 'onfocus', 'onblur', 'onsubmit', 'onpaste', 'oncontextmenu', 'onwheel', 'onscroll', 'ontoggle', 'ondragstart', 'ondragover', 'ondrop']
const morphKey = (n) => (n.nodeType === 1 ? n.getAttribute('data-key') ?? (n.id || n.getAttribute('data-board-id')) ?? null : null)
function patchKids(parent, next) {
  next = next.map((n) => n.keep ?? n)
  const old = [...parent.childNodes]
  const keyed = new Map()
  for (const o of old) { const k = morphKey(o); if (k != null && !keyed.has(`${o.nodeName}|${k}`)) keyed.set(`${o.nodeName}|${k}`, o) }
  const used = new Set()
  let cursor = 0

  const fresh = (n) => { if (n.nodeType === 1) for (const e of n.querySelectorAll('*')) if (e.keep) e.replaceWith(e.keep); return n }
  const out = next.map((n) => {
    if (n.isConnected) { used.add(n); return n }
    const k = morphKey(n)
    let o = null
    if (k != null) o = keyed.get(`${n.nodeName}|${k}`)
    else {
      while (cursor < old.length && (used.has(old[cursor]) || morphKey(old[cursor]) != null)) cursor++
      if (cursor < old.length && old[cursor].nodeName === n.nodeName) o = old[cursor++]
    }
    if (!o || used.has(o)) return fresh(n)
    if (o.nodeType === 1 && (OPAQUE.has(o.nodeName) || o.hasAttribute('data-opaque') || n.hasAttribute('data-opaque'))) {
      if (o.nodeName === 'IFRAME' && o.getAttribute('src') === n.getAttribute('src')) { used.add(o); return o }

      if (FIELDS.has(o.nodeName) && o === document.activeElement && o.nodeName === n.nodeName) { used.add(o); patchNode(o, n); return o }
      return fresh(n)
    }
    used.add(o)
    patchNode(o, n)
    return o
  })
  for (const o of old) if (!used.has(o) && !out.includes(o)) o.remove()
  out.forEach((n, i) => { if (parent.childNodes[i] !== n) parent.insertBefore(n, parent.childNodes[i] ?? null) })
}
function patchNode(o, n) {
  if (o.nodeType !== 1) { if (o.nodeValue !== n.nodeValue) o.nodeValue = n.nodeValue; return }
  for (const a of [...o.attributes]) if (!n.hasAttribute(a.name) && !(a.name === 'open' && o.nodeName === 'DETAILS')) o.removeAttribute(a.name)
  for (const a of [...n.attributes]) {
    if (a.name === 'open' && o.nodeName === 'DETAILS') continue
    if (o.getAttribute(a.name) !== a.value) o.setAttribute(a.name, a.value)
  }
  if (o.nodeName === 'DETAILS' && !o.__toggled) { o.__toggled = true; o.addEventListener('toggle', () => { o.__user = true }) }
  if (o.nodeName === 'DETAILS' && !o.__user && o.open !== n.open) o.open = n.open
  const on = n.__on || {}
  for (const t of Object.keys(o.__on || {})) if (!(t in on)) o.__on[t] = undefined
  for (const [t, fn] of Object.entries(on)) listen(o, t, fn)
  for (const p of ON_PROPS) if (o[p] !== n[p]) o[p] = n[p]
  for (const k of Object.keys(n)) if (k !== '__on') o[k] = n[k]
  patchKids(o, [...n.childNodes])
}

const put = (el, ...kids) => el.replaceChildren(...kids.flat().filter((k) => k != null && k !== false && k !== ''))
const place = (el) => { (stack.at(-1) || document.getElementById('board')).append(el); return el }
const api = (path, opts) => fetch(`_api/${path}`, opts).then(async (r) => {
  const data = await r.json()
  if (!r.ok) throw new Error(data?.error || `HTTP ${r.status}`)
  return data
})
const post = (path, method, payload) => api(path, { method, headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) })
const on = (kind, fn) => { listeners[kind].add(fn); return () => listeners[kind].delete(fn) }
const emit = (kind, v) => { for (const fn of listeners[kind]) fn(v) }
const fill = (tpl, obj) => String(tpl).replace(/\{(\w+)\}/g, (_, k) => obj?.[k] ?? '')

export function toast(text, tone = 's1', ms = 6000) {
  let box = document.querySelector('.k-toasts')
  if (!box) box = document.body.appendChild(h('div', { class: 'k-toasts' }))
  const t = box.appendChild(h('div', { class: 'k-toast', style: { '--tone': `var(--${tone})` } }, text))
  setTimeout(() => t.remove(), ms)
}

const nf = new Intl.NumberFormat('fr-FR')
export const fmt = {
  num: (v) => (v == null || v === '' ? '' : nf.format(Number(v))),
  money: (v, cur = 'EUR') => (v == null || v === '' ? '' : new Intl.NumberFormat('fr-FR', { style: 'currency', currency: cur }).format(Number(v))),
  date: (v) => (v ? new Date(v).toLocaleDateString('fr-FR') : ''),
  datetime: (v) => (v ? new Date(v).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }) : ''),
  ago(v) {
    if (!v) return ''
    const s = Math.round((Date.now() - new Date(v).getTime()) / 1000)
    if (s < 60) return `il y a ${s} s`
    if (s < 3600) return `il y a ${Math.round(s / 60)} min`
    if (s < 86400) return `il y a ${Math.round(s / 3600)} h`
    return `il y a ${Math.round(s / 86400)} j`
  },
}

class Source {
  constructor(label) { this.label = label; this.rows = null; this.meta = {}; this.subs = new Set() }
  subscribe(fn) { this.subs.add(fn); if (this.rows !== null) fn(this.rows, this.meta); return () => this.subs.delete(fn) }
  set(rows, meta = {}) { this.rows = rows; this.meta = meta; for (const fn of this.subs) fn(rows, meta) }
  get ready() { return this.rows !== null ? Promise.resolve(this.rows) : new Promise((r) => { const off = this.subscribe((rows) => { r(rows); queueMicrotask(off) }) }) }
}

export function source(name, params = {}) {
  const key = `${name}|${JSON.stringify(params)}`
  if (sources.has(key)) {
    const known = sources.get(key)
    chipOwner.set(name, JSON.stringify(params))
    renderSourceChip(known)
    return known
  }
  const src = new Source(name)
  src.name = name
  src.params = params
  src.load = (force = false) => {
    src.meta = { ...src.meta, loading: true }
    renderSourceChip(src)
    return api(`source?name=${encodeURIComponent(name)}&params=${encodeURIComponent(JSON.stringify(params))}${force ? '&force=1' : ''}${ctx?.thumb ? '&cacheOnly=1' : ''}`)
      .then((d) => apply(src, d))
      .catch((e) => apply(src, { rows: src.rows ?? [], error: { stderr: e.message } }))
  }
  sources.set(key, src)
  src.load()
  return src
}
function apply(src, d) {
  src.set(Array.isArray(d.rows) ? d.rows : d.rows == null ? [] : d.rows, { fetchedAt: d.fetchedAt, error: d.error, stale: d.stale, refreshing: d.refreshing, loading: false, ms: d.ms })
  renderSourceChip(src)
}

export function derive(inputs, fn) {
  const list = Array.isArray(inputs) ? inputs : [inputs]
  const out = new Source('derived')
  const recompute = () => {
    if (list.some((s) => s.rows === null)) return
    out.set(fn(...list.map((s) => s.rows)), list[0].meta)
  }
  out.recompute = recompute
  for (const s of list) s.subscribe(recompute)
  return out
}

const chipOwner = new Map()
function renderSourceChip(src) {
  const bar = document.querySelector('.k-sources')
  if (!bar) return
  const key = JSON.stringify(src.params)
  if (src.meta.loading) chipOwner.set(src.name, key)
  else if (chipOwner.has(src.name) && chipOwner.get(src.name) !== key) return
  const id = `src-${src.name}`
  let chip = [...bar.children].find((c) => c.dataset.key === id)
  if (!chip) chip = bar.appendChild(h('span', { class: 'k-src', 'data-key': id, 'data-board-id': `source:${src.name}` }))
  const m = src.meta
  chip.classList.toggle('err', !!m.error)
  put(chip,
    h('span', {}, src.name + (Object.keys(src.params).length ? ` (${Object.values(src.params).join(', ')})` : '')),
    h('span', { class: 'muted' }, m.loading || m.refreshing ? '…' : m.error ? (m.error.access ? 'accès' : 'erreur') : fmt.ago(m.fetchedAt)),
    h('button', { title: m.error ? m.error.stderr : 'Rafraîchir', onclick: () => src.load(true) }, h('span', { class: m.loading || m.refreshing ? 'spin' : '' }, '↻')),
  )
}

export const store = {
  selected: new Set(),
  current: null,
  filters: {},
  open(id, row) { this.current = id == null ? null : { id, row }; emit('current', this.current) },
  select(ids) { this.selected = new Set(ids); emit('selected', this.selected) },
  toggle(id) { this.selected.has(id) ? this.selected.delete(id) : this.selected.add(id); emit('selected', this.selected) },
}

export function section(title, fn, attrs = {}) {
  const el = place(h('section', { class: 'k-section', ...attrs }, title ? h('h2', {}, title) : null))
  stack.push(el)
  try { fn?.() } finally { stack.pop() }
  return el
}

export function columns(...fns) {
  let widths = null
  if (Array.isArray(fns[0])) widths = fns.shift()
  const el = place(h('div', { class: 'k-columns', style: { gridTemplateColumns: widths ? widths.join(' ') : `repeat(${fns.length}, minmax(0, 1fr))` } }))
  for (const fn of fns) {
    const col = el.appendChild(h('div', { style: { minWidth: 0, display: 'flex', flexDirection: 'column', gap: '16px' } }))
    stack.push(col)
    try { fn() } finally { stack.pop() }
  }
  return el
}

export function text(md) {
  const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c])
  const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '<code>$1</code>').replace(/\[(.+?)\]\((https?:[^)]+)\)/g, '<a href="$2" target="_blank">$1</a>')
  return place(h('div', { class: 'k-text', html: md.trim().split(/\n{2,}/).map((p) => `<p>${inline(p)}</p>`).join('') }))
}

const TONES = { ok: 'good', good: 'good', done: 'good', ready: 'good', warning: 'warning', warn: 'warning', pending: 'warning', ko: 'critical', error: 'critical', failed: 'critical', critical: 'critical', serious: 'serious', missing: 'serious', disabled: 'serious' }
const ICONS = { good: '✓', warning: '!', serious: '!', critical: '✕' }

export function status(key, { label, map = {} } = {}) {
  return {
    key, label: label ?? key,
    render(row) {
      const v = row[key]
      if (v == null || v === '') return ''
      const tone = map[v] || TONES[String(v).toLowerCase()]
      return h('span', { class: 'k-status', 'data-icon': tone ? ICONS[tone] : '•', style: tone ? { '--tone': `var(--${tone})` } : null }, String(v))
    },
    sortValue: (row) => row[key],
  }
}
export function copyButton(value, what = 'copié') {
  return h('button', { class: 'k-copy', title: `Copier ${value}`, onclick: (e) => { e.stopPropagation(); navigator.clipboard.writeText(String(value)); toast(`${what} : ${value}`, 'good', 2000) } }, '⧉')
}

export function copy(key, { label, short = false } = {}) {
  return { key, label: label ?? key, render: (row) => row[key] == null ? '' : h('span', { class: 'k-mono' }, short ? String(row[key]).slice(0, 8) + '…' : row[key], ' ', copyButton(row[key], key)) }
}
export function link(key, href, { label, text: txt } = {}) {
  return { key, label: label ?? key, render: (row) => { const u = typeof href === 'function' ? href(row) : row[href || key]; return u ? h('a', { href: u, target: '_blank', onclick: (e) => e.stopPropagation() }, txt ? (typeof txt === 'function' ? txt(row) : txt) : row[key]) : '' } }
}
export const num = (key, label) => ({ key, label: label ?? key, num: true, render: (row) => fmt.num(row[key]) })
export const money = (key, cur = 'EUR', label) => ({ key, label: label ?? key, num: true, render: (row) => fmt.money(row[key], typeof cur === 'function' ? cur(row) : cur) })
export const date = (key, label) => ({ key, label: label ?? key, kind: 'date', render: (row) => fmt.date(row[key]), sortValue: (row) => row[key] })
export const ago = (key, label) => ({ key, label: label ?? key, kind: 'date', render: (row) => h('span', { class: 'k-nowrap', title: fmt.datetime(row[key]) }, fmt.ago(row[key])), sortValue: (row) => row[key] })

function col(c) {
  if (typeof c === 'string') return { key: c, label: c, render: (row) => row[c] ?? '' }
  return { label: c.key, render: (row) => row[c.key] ?? '', ...c }
}

export function tiles(src, fn) {
  const el = place(h('div', { class: 'k-tiles' }))
  src.subscribe((rows) => {
    put(el, ...fn(rows).map(([label, value, tone, sub, actions]) =>
      h('div', { class: 'k-tile', 'data-board-id': `tile:${label}`, 'data-tone': tone || null, style: tone ? { '--tone': `var(--${tone})` } : null },
        h('div', { class: 'v' }, typeof value === 'number' ? fmt.num(value) : value), h('div', { class: 'l' }, label), sub ? h('div', { class: 's' }, sub) : null,
        actions?.length ? h('div', { class: 'k-tile-actions' }, ...actions.map((a) => actionButton(a, {}, { mount: false }))) : null)))
  })
  return el
}

export function checks(src, fn) {
  const el = place(h('div', { class: 'k-checks' }))
  src.subscribe((rows) => {
    put(el, ...fn(rows).map((c) => {
      const btn = c.action ? actionButton(c.action, c.params || {}, { label: '↻', mount: false }) : null
      if (btn) { btn.classList.add('k-check-btn'); btn.title = ctx.actions[c.action]?.label || c.action }
      return h('div', { class: 'k-check', 'data-board-id': `check:${c.label}`, 'data-tone': c.tone || null, title: c.hint || null,
        style: c.tone ? { '--tone': `var(--${c.tone})` } : null },
      h('span', { class: 'l' }, c.label), c.value == null || c.value === '' ? null : h('span', { class: 'v' }, c.value), btn)
    }))
  })
  return el
}

export function segmented(src, fn) {
  const el = place(h('div', { class: 'k-seg' }))
  let rows = null
  let rowsAt = 0
  let pending = null

  const render = () => {
    if (!rows) return
    const cfg = fn(rows)
    const j = jobState[cfg.job] || { queue: [], running: null, done: [], failed: [] }
    const idOf = (params) => cfg.options.find((o) => JSON.stringify(cfg.params(o.id)) === JSON.stringify(params))?.id
    const running = j.running ? idOf(j.running.params) : null
    const queued = j.queue.length ? idOf(j.queue[0]) : null
    if (pending && (running || queued || [...j.done, ...j.failed].some((x) => x.at >= pending.at))) pending = null
    const last = [...j.done.map((d) => ({ ...d, ok: true })), ...j.failed.map((f) => ({ ...f, ok: false }))].sort((a, b) => b.at - a.at)[0]

    const settling = !running && !queued && !pending && last?.ok && last.at > rowsAt ? idOf(last.params) : null
    const busyId = running || queued || pending?.id || settling || null
    const m = running ? /^(\d+)\/(\d+) (.*)$/.exec(j.running.progress || '') : null
    const pct = settling ? 100 : m ? Math.round(((+m[1] - 0.5) / +m[2]) * 100) : 5
    const step = settling ? 'vérification…' : m ? `${m[1]}/${m[2]} ${m[3]}` : 'démarrage…'
    const failedId = !busyId && last && !last.ok ? idOf(last.params) : null

    const click = (o) => {
      pending = { id: o.id, at: Date.now() }
      render()
      post('jobs', 'POST', { name: cfg.job, items: [cfg.params(o.id)], confirmed: true }).catch((err) => { pending = null; toast(err.message, 'critical'); render() })
    }

    put(el,
      h('div', { class: 'k-seg-row', 'data-busy': busyId ? '' : null, style: { gridTemplateColumns: `repeat(${cfg.options.length}, minmax(0, 1fr))` } },
        ...cfg.options.map((o) => {
          const isActive = o.id === cfg.active && !busyId
          const isBusy = busyId === o.id
          const failed = failedId === o.id
          const clickable = !busyId && (o.id !== cfg.active || o.broken)
          const tone = isBusy ? 's1' : failed ? 'critical' : isActive ? o.tone : null
          const err = failed ? String(last.output || '').split('\n').filter(Boolean).at(-1) : null
          return h('button', {
            class: 'k-seg-opt', type: 'button', 'data-board-id': `seg:${o.id}`, disabled: clickable ? null : true,
            'data-active': isActive ? '' : null, 'data-busy': isBusy ? '' : null, title: err || (isBusy ? step : null),
            style: tone ? { '--tone': `var(--${tone})` } : null,
            onclick: clickable ? () => click(o) : null,
          },
          h('span', { class: 'l' }, o.label),
          isBusy ? h('span', { class: 's' }, step) : err || o.sub ? h('span', { class: 's' }, err || o.sub) : null,
          isActive || isBusy || failed ? h('i', { class: 'u', style: { width: isBusy ? `${pct}%` : '100%' } }) : null)
        })),
      cfg.note ? h('div', { class: 'k-seg-note', 'data-tone': cfg.noteTone || null, style: cfg.noteTone ? { '--tone': `var(--${cfg.noteTone})` } : null }, cfg.note) : null)
  }
  src.subscribe((r) => { rows = r; rowsAt = Date.now(); render() })
  on('jobs', render)
  return el
}

export function filters(src, { search = [], facets = [], placeholder = 'Filtrer…' } = {}) {
  const state = { q: '', facets: {} }
  const bar = place(h('div', { class: 'k-filters' }))
  const out = derive(src, (rows) => rows.filter((r) => {
    if (state.q && !search.some((k) => String(r[k] ?? '').toLowerCase().includes(state.q))) return false
    return Object.entries(state.facets).every(([k, v]) => !v || String(r[k] ?? '') === v)
  }))
  const input = search.length ? bar.appendChild(h('input', { type: 'search', placeholder, oninput: (e) => { state.q = e.target.value.toLowerCase(); sync() } })) : null
  const selects = {}
  for (const f of facets) {
    const key = typeof f === 'string' ? f : f.key
    selects[key] = bar.appendChild(h('select', { onchange: (e) => { state.facets[key] = e.target.value; sync() } }))
  }
  src.subscribe((rows) => {
    for (const [key, sel] of Object.entries(selects)) {
      const counts = new Map()
      for (const r of rows) counts.set(String(r[key] ?? ''), (counts.get(String(r[key] ?? '')) || 0) + 1)
      const keep = sel.value
      put(sel, h('option', { value: '' }, `${key} : tous`), ...[...counts].sort((a, b) => b[1] - a[1]).map(([v, n]) => h('option', { value: v }, `${v || '—'} (${n})`)))
      sel.value = keep
    }
  })
  function sync() { store.filters = { q: state.q, ...state.facets, ...(store.filters.columns ? { columns: store.filters.columns } : {}) }; out.recompute() }
  out.setSearch = (q) => { state.q = String(q || '').toLowerCase(); if (input) input.value = q || ''; sync() }
  out.setFacet = (k, v) => { state.facets[k] = v; if (selects[k]) selects[k].value = v; sync() }
  filterSources.push(out)
  return out
}
const filterSources = []

export function table(src, { id, cols, select = false, open = true, pageSize = 100, csv = true, empty = 'Aucune ligne.', review: reviewOpt = false } = {}) {
  const wrap = place(h('div', { class: 'k-table-outer' }))
  const box = wrap.appendChild(h('div', { class: `k-table-wrap${select ? ' k-has-select' : ''}` }))
  const more = wrap.appendChild(h('button', { class: 'k-more-cols', onclick: () => box.scrollBy({ left: box.clientWidth * 0.8, behavior: 'smooth' }) }))
  const foot = wrap.appendChild(h('div', { class: 'k-table-foot' }))
  let rows = []
  let columnsDef = null
  let sort = { key: null, dir: 1 }
  let limit = pageSize
  let shownRows = []
  const tableNo = tables.length
  const colFilters = readHashFilters(tableNo)
  const idOf = (r) => (typeof id === 'function' ? id(r) : r[id ?? Object.keys(r)[0]])
  tables.push({ src, idOf })

  function render() {
    columnsDef ??= (cols || (rows[0] ? Object.keys(rows[0]) : [])).map(col)
    const kept = filterRows(rows)
    const sorted = sort.key == null ? kept : [...kept].sort((a, b) => {
      const c = columnsDef.find((x) => x.key === sort.key)
      const va = c?.sortValue ? c.sortValue(a) : a[sort.key], vb = c?.sortValue ? c.sortValue(b) : b[sort.key]
      if (va == null) return 1
      if (vb == null) return -1
      return (typeof va === 'number' && typeof vb === 'number' ? va - vb : String(va).localeCompare(String(vb), 'fr', { numeric: true })) * sort.dir
    })
    const head = h('tr', {}, select ? h('th', { style: { width: '28px' } }, h('input', { type: 'checkbox', title: 'Tout sélectionner', checked: kept.length > 0 && kept.every((r) => store.selected.has(idOf(r))), onclick: (e) => { e.stopPropagation(); store.select(e.target.checked ? kept.map(idOf) : []) } })) : null,
      ...columnsDef.map((c) => h('th', { class: c.num ? 'num' : null, 'data-key': c.key }, h('div', { class: 'k-th' },
        h('span', { class: 'k-sort', onclick: () => sortBy(c.key, sort.key === c.key ? -sort.dir : 1) }, c.label, sort.key === c.key ? (sort.dir > 0 ? ' ↑' : ' ↓') : ''),
        h('button', { class: `k-colmenu${colFilters[c.key] ? ' on' : ''}`, title: colFilters[c.key] ? `Filtre : ${describeFilter(colFilters[c.key])}` : c.filter === false ? 'Trier' : 'Trier, filtrer', html: MENU_ICON, onclick: (e) => { e.stopPropagation(); openMenu(c, e.currentTarget) } })))))
    shownRows = sorted
    const body = sorted.slice(0, limit).map((r) => {
      const rid = idOf(r)
      const tr = h('tr', { 'data-board-id': rid, class: store.current?.id === rid ? 'open' : null, 'data-clickable': open ? true : null, onclick: open ? () => store.open(rid, r) : null },
        select ? h('td', {}, h('input', { type: 'checkbox', checked: store.selected.has(rid), onclick: (e) => { e.stopPropagation(); store.toggle(rid) } })) : null,
        ...columnsDef.map((c) => h('td', { class: c.num ? 'num' : null }, c.render(r))))
      return tr
    })
    put(box, h('table', { class: 'k-table' }, h('thead', {}, head), h('tbody', {}, body.length ? body : h('tr', {}, h('td', { colspan: columnsDef.length + (select ? 1 : 0), class: 'muted' }, rows.length ? 'Aucune ligne ne passe les filtres.' : empty)))))
    put(foot,
      h('span', {}, `${kept.length !== rows.length ? `${nf.format(kept.length)} / ` : ''}${nf.format(rows.length)} ligne${rows.length > 1 ? 's' : ''}`,
        Object.keys(colFilters).length ? h('button', { class: 'k-link', onclick: () => { for (const k of Object.keys(colFilters)) delete colFilters[k]; filtersChanged() } }, 'effacer les filtres') : null,
        `${select && store.selected.size ? ` · ${store.selected.size} sélectionnée${store.selected.size > 1 ? 's' : ''}` : ''}`),
      h('span', {}, kept.length > limit ? h('button', { class: 'k-btn', onclick: () => { limit += pageSize; render() } }, `Afficher ${Math.min(pageSize, kept.length - limit)} de plus`) : null,
        csv ? h('button', { class: 'k-btn', onclick: () => downloadCsv(sorted, columnsDef) }, 'CSV') : null),
      reviewOpt ? h('span', { class: 'k-keys' }, '↑ ↓ ligne · 1–9 action') : null,
    )
    foot.append(more)
    requestAnimationFrame(hidden)
  }

  const valueOf = (c, r) => (c.sortValue ? c.sortValue(r) : r[c.key])
  const kindOf = (c, list) => (c.num ? 'num' : c.kind === 'date' ? 'date' : new Set(list.map((r) => String(valueOf(c, r) ?? ''))).size <= 20 ? 'set' : 'text')
  const bound = (kind, v, end) => (v === '' || v == null ? null : kind === 'date' ? new Date(`${v}T${end ? '23:59:59.999' : '00:00:00'}`).getTime() : Number(v))
  function passes(c, f, r) {
    const v = valueOf(c, r)
    if (f.set) return f.set.includes(String(v ?? ''))
    if (f.text != null) return String(v ?? '').toLowerCase().includes(f.text.toLowerCase())
    if (v == null || v === '') return false
    const x = f.kind === 'date' ? new Date(v).getTime() : Number(v)
    const lo = bound(f.kind, f.min, false), hi = bound(f.kind, f.max, true)
    return (lo == null || x >= lo) && (hi == null || x <= hi)
  }
  function filterRows(list, except) {
    const active = columnsDef.filter((c) => colFilters[c.key] && c.key !== except)
    return active.length ? list.filter((r) => active.every((c) => passes(c, colFilters[c.key], r))) : list
  }
  function filtersChanged() {
    writeHashFilters(tableNo, colFilters)
    const summary = Object.fromEntries(Object.entries(colFilters).map(([k, f]) => [k, describeFilter(f)]))
    const columns = { ...store.filters.columns }
    for (const c of columnsDef) delete columns[c.key]
    Object.assign(columns, summary)
    store.filters = { ...store.filters, columns }
    if (!Object.keys(columns).length) delete store.filters.columns
    limit = pageSize
    render()
  }
  function sortBy(key, dir) { sort = { key, dir }; render() }
  function openMenu(c, anchor) {
    const sorts = h('div', { class: 'k-pop-sort' }, ...[[1, '↑ Croissant'], [-1, '↓ Décroissant']].map(([dir, label]) =>
      h('button', { class: sort.key === c.key && sort.dir === dir ? 'on' : null, onclick: () => { sortBy(c.key, dir); closePopover() } }, label)))
    if (c.filter === false) return popover(anchor, h('div', { class: 'k-pop-title' }, c.label), sorts)
    const others = filterRows(rows, c.key)
    const kind = kindOf(c, rows)
    const cur = colFilters[c.key]
    const set = (f) => { if (f) colFilters[c.key] = f; else delete colFilters[c.key]; filtersChanged() }
    let body
    if (kind === 'set') {
      const counts = new Map()
      for (const r of others) { const v = String(valueOf(c, r) ?? ''); counts.set(v, (counts.get(v) || 0) + 1) }
      for (const v of cur?.set || []) if (!counts.has(v)) counts.set(v, 0)
      const values = [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'fr', { numeric: true }))
      const chosen = new Set(cur?.set ?? values.map(([v]) => v))
      const apply = () => set(chosen.size === values.length ? null : { set: [...chosen] })
      const boxes = values.map(([v, n]) => h('label', {}, h('input', { type: 'checkbox', checked: chosen.has(v), onchange: (e) => { e.target.checked ? chosen.add(v) : chosen.delete(v); apply() } }), h('span', {}, v || '—'), h('span', { class: 'muted' }, nf.format(n))))
      const all = (on) => { chosen.clear(); if (on) for (const [v] of values) chosen.add(v); for (const b of boxes) b.firstChild.checked = on; apply() }
      body = [h('div', { class: 'k-pop-row' }, h('button', { class: 'k-link', onclick: () => all(true) }, 'tout'), h('button', { class: 'k-link', onclick: () => all(false) }, 'aucun')), h('div', { class: 'k-pop-list' }, boxes)]
    } else if (kind === 'text') {
      body = [h('input', { type: 'search', placeholder: 'Contient…', value: cur?.text ?? '', oninput: (e) => set(e.target.value ? { text: e.target.value } : null) })]
    } else {
      const type = kind === 'date' ? 'date' : 'number'
      const range = { min: cur?.min ?? '', max: cur?.max ?? '' }
      const apply = () => set(range.min === '' && range.max === '' ? null : { kind, ...range })
      body = [h('div', { class: 'k-pop-range' },
        h('input', { type, placeholder: 'min', value: range.min, oninput: (e) => { range.min = e.target.value; apply() } }), '→',
        h('input', { type, placeholder: 'max', value: range.max, oninput: (e) => { range.max = e.target.value; apply() } }))]
    }
    popover(anchor, h('div', { class: 'k-pop-title' }, c.label), sorts, h('div', { class: 'k-pop-title' }, 'Filtrer', cur ? h('button', { class: 'k-link', onclick: () => { set(null); closePopover() } }, 'effacer') : null), body)
  }

  function hidden() {
    const right = box.getBoundingClientRect().right
    const n = [...box.querySelectorAll('thead th')].filter((th) => th.getBoundingClientRect().right > right + 2).length
    more.textContent = n ? `${n} colonne${n > 1 ? 's' : ''} à droite →` : ''
    more.hidden = !n
    wrap.classList.toggle('k-cut', n > 0)
  }
  box.addEventListener('scroll', hidden)
  new ResizeObserver(hidden).observe(box)

  if (reviewOpt) {
    const pick = typeof reviewOpt === 'object' && reviewOpt.next ? reviewOpt.next : () => true
    const step = (dir, filter = () => true) => {
      const i = shownRows.findIndex((r) => idOf(r) === store.current?.id)
      for (let j = i + dir; j >= 0 && j < shownRows.length; j += dir) {
        if (filter(shownRows[j])) return openRow(shownRows[j])
      }
    }
    const openRow = (r) => {
      store.open(idOf(r), r)
      box.querySelector(`tr[data-board-id="${CSS.escape(String(idOf(r)))}"]`)?.scrollIntoView({ block: 'nearest' })
    }
    review = { next: () => step(1), prev: () => step(-1), advance: () => step(1, pick) }
    on('acted', () => review.advance())
    installKeys()
  }
  src.subscribe((r) => { rows = Array.isArray(r) ? r : []; render(); if (!filtersChanged.done && Object.keys(colFilters).length) { filtersChanged.done = true; filtersChanged() } })
  on('selected', render)
  on('current', render)
  return wrap
}

const MENU_ICON = '<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M1 2.5h10M2.75 6h6.5M4.5 9.5h3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'
const describeFilter = (f) => (f.set ? f.set.map((v) => v || '—').join(', ') : f.text != null ? `contient « ${f.text} »` : `${f.min || '…'} → ${f.max || '…'}`)

function readHashFilters(no) {
  try { return { ...JSON.parse(decodeURIComponent(location.hash.match(/[#&]f=([^&]*)/)?.[1] || '{}'))[no] } } catch { return {} }
}
function writeHashFilters(no, f) {
  let all = {}
  try { all = JSON.parse(decodeURIComponent(location.hash.match(/[#&]f=([^&]*)/)?.[1] || '{}')) } catch {}
  if (Object.keys(f).length) all[no] = f; else delete all[no]
  const rest = location.hash.replace(/^#/, '').split('&').filter((p) => p && !p.startsWith('f='))
  if (Object.keys(all).length) rest.push(`f=${encodeURIComponent(JSON.stringify(all))}`)
  history.replaceState(null, '', `${location.pathname}${location.search}${rest.length ? `#${rest.join('&')}` : ''}`)
}

let pop = null
function popover(anchor, ...kids) {
  closePopover()
  pop = document.body.appendChild(h('div', { class: 'k-pop', onclick: (e) => e.stopPropagation() }, ...kids))
  const a = anchor.getBoundingClientRect()
  pop.style.top = `${a.bottom + 4}px`
  pop.style.left = `${Math.max(8, Math.min(a.left, innerWidth - pop.offsetWidth - 8))}px`
  pop.querySelector('input')?.focus()
}
function closePopover() { pop?.remove(); pop = null }
document.addEventListener('click', (e) => { if (pop && !pop.contains(e.target) && !e.target.closest?.('.k-colmenu')) closePopover() })
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePopover() })
addEventListener('scroll', (e) => { if (pop && !pop.contains(e.target)) closePopover() }, true)

function downloadCsv(rows, cols) {
  const q = (v) => (v == null ? '' : /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v))
  const lines = [cols.map((c) => q(c.label)).join(','), ...rows.map((r) => cols.map((c) => q(r[c.key])).join(','))]
  const a = h('a', { href: URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/csv' })), download: `${ctx.board.replace('/', '-')}.csv` })
  a.click()
}

export function detail({ title, fields = [], note: withNote = true, actions = [], jobs: jobNames = [], extra, empty = 'Clique une ligne pour voir le détail.' } = {}) {
  const el = place(h('section', { class: 'k-section k-detail', 'data-board-id': 'detail' }))
  const render = (cur) => {
    if (!cur) { put(el, h('p', { class: 'muted' }, empty)); return }
    const r = cur.row
    put(el,
      h('h2', {}, title ? (typeof title === 'function' ? title(r) : r[title]) : cur.id),
      fields.length ? h('dl', {}, ...fields.map(col).flatMap((c) => [h('dt', {}, c.label), h('dd', {}, c.render(r))])) : null,
      actions.length || jobNames.length ? h('div', { class: 'actions' },
        ...actions.map((a) => (typeof a === 'string' ? actionButton(a, r, { mount: false }) : actionButton(a.name, a.params ? a.params(r) : r, { ...a, mount: false }))),
        ...jobNames.map((j) => jobButton(j, () => [r], { mount: false }))) : null,
      withNote ? note(cur.id, { mount: false }) : null,
    )
    if (extra) {
      const out = extra(r, el)
      if (out instanceof Node) el.append(out)
    }
  }
  render(store.current)
  on('current', render)
  return el
}

export function mikado(src, { title = 'Plan Mikado', height = 560 } = {}) {
  const wrap = place(h('section', { class: 'k-section k-mikado', 'data-board-id': 'mikado' }))
  const graph = h('div', { class: 'k-mikado-graph', style: { height: `${height}px` } })
  const info = h('div', { class: 'k-mikado-info' })
  const selected = { id: null, node: null }
  const graphId = `mikado-${Math.random().toString(36).slice(2)}`
  const idOf = (node) => String(node.id)
  const normalize = (value) => {
    const data = Array.isArray(value) ? { nodes: value } : value || {}
    const nodes = (data.nodes || []).map((node) => ({ ...node, id: String(node.id), dependsOn: [...(node.dependsOn || node.dependencies || [])].map(String) }))
    return { ...data, nodes, root: data.root == null ? null : String(data.root) }
  }
  const statusText = { todo: 'À faire', in_progress: 'En cours', done: 'Terminé', blocked: 'Bloqué', skipped: 'Ignoré' }
  const statusTone = { todo: 'pending', in_progress: 'warning', done: 'done', blocked: 'critical', skipped: 'missing' }
  const commitTitle = (commit) => commit?.message?.split('\n', 1)[0] || commit?.subject || ''

  function layout(data) {
    const byId = new Map(data.nodes.map((node) => [node.id, node]))
    const level = new Map()
    const visiting = new Set()
    const getLevel = (id) => {
      if (level.has(id)) return level.get(id)
      if (visiting.has(id)) return 0
      visiting.add(id)
      const node = byId.get(id)
      const value = node?.dependsOn.length ? Math.max(...node.dependsOn.map((dep) => getLevel(dep) + 1)) : 0
      visiting.delete(id)
      level.set(id, value)
      return value
    }
    for (const node of data.nodes) getLevel(node.id)
    const maxLevel = Math.max(0, ...level.values())
    return { byId, level, maxLevel }
  }

  function showNode(node, data, state) {
    selected.id = node.id
    selected.node = node
    store.open(node.id, node)
    const commit = node.commit
    const files = commit?.files || []
    const body = [
      h('div', { class: 'k-mikado-detail-head' },
        h('div', {}, h('h3', {}, node.label || node.title || node.id), h('div', { class: 'muted' }, node.repo || 'Repo non précisé')),
        h('span', { class: 'k-status', 'data-icon': statusTone[node.status] ? ICONS[TONES[statusTone[node.status]]] : '•', style: statusTone[node.status] ? { '--tone': `var(--${TONES[statusTone[node.status]]})` } : null }, statusText[node.status] || node.status || 'À faire')),
      node.description ? h('p', {}, node.description) : null,
      node.dependsOn.length ? h('div', { class: 'k-mikado-deps' }, h('b', {}, 'Prérequis'), h('div', {}, ...node.dependsOn.map((id) => h('button', { class: 'k-link', onclick: () => byIdFrom(data, id, state) }, data.nodes.find((candidate) => candidate.id === id)?.label || id)))) : null,
      commit ? h('div', { class: 'k-mikado-commit' },
        h('div', { class: 'k-mikado-commit-title' }, h('b', {}, 'Commit associé'), commit.url ? h('a', { href: commit.url, target: '_blank' }, commit.sha || 'Voir le commit') : h('code', {}, commit.sha || 'SHA absent')),
        commitTitle(commit) ? h('div', {}, commitTitle(commit)) : null,
        commit.author ? h('div', { class: 'muted' }, `par ${commit.author}`) : null,
        files.length ? h('details', { open: true }, h('summary', {}, `${files.length} fichier${files.length > 1 ? 's' : ''} modifié${files.length > 1 ? 's' : ''}`), h('div', { class: 'k-mikado-files' }, ...files.map(fileBlock))) : null,
        commit.content ? h('details', { open: true }, h('summary', {}, 'Contenu du commit'), h('pre', { class: 'k-mikado-content' }, commit.content)) : null,
      ) : h('div', { class: 'k-mikado-no-commit' }, node.status === 'done' ? 'Étape terminée sans commit associé.' : 'Aucun commit associé pour le moment.'),
    ]
    put(info, h('h2', {}, 'Détail'), ...body)
    for (const card of graph.querySelectorAll('.k-mikado-node')) card.classList.toggle('selected', card.dataset.boardId === node.id)
  }

  function byIdFrom(data, id, state) {
    const node = data.nodes.find((candidate) => candidate.id === String(id))
    if (node) showNode(node, data, state)
  }

  function fileBlock(file) {
    const label = file.path || file.filename || 'Fichier sans nom'
    const stats = file.additions != null || file.deletions != null ? ` (+${file.additions || 0} / -${file.deletions || 0})` : ''
    return h('details', { class: 'k-mikado-file' }, h('summary', {}, h('code', {}, label), stats), file.diff || file.content ? h('pre', { class: 'k-mikado-content' }, file.diff || file.content) : null)
  }

  function render(value) {
    const data = normalize(value)
    const state = layout(data)
    const done = data.nodes.filter((node) => node.status === 'done').length
    const blocked = data.nodes.filter((node) => node.status === 'blocked').length
    const pct = data.nodes.length ? Math.round((done / data.nodes.length) * 100) : 0
    const current = selected.id ? data.nodes.find((node) => node.id === selected.id) : null
    const controls = h('div', { class: 'k-mikado-controls' })
    put(controls,
      h('button', { class: 'k-btn', title: 'Zoomer', onclick: () => viewport.zoomBy(1.2) }, '+'),
      h('button', { class: 'k-btn', title: 'Dézoomer', onclick: () => viewport.zoomBy(1 / 1.2) }, '−'),
      h('button', { class: 'k-btn', title: 'Taille réelle', onclick: () => viewport.reset() }, '100 %'),
      h('button', { class: 'k-btn', title: 'Recentrer l’arbre', onclick: () => viewport.center() }, 'Recentrer'),
    )
    put(wrap, h('div', { class: 'k-mikado-header' },
      h('div', {}, h('h2', {}, title), data.description ? h('p', { class: 'muted' }, data.description) : null),
      h('div', { class: 'k-mikado-header-right' }, h('div', { class: 'k-mikado-progress' }, h('b', {}, `${pct} %`), h('span', {}, `${done}/${data.nodes.length} étapes`, blocked ? ` · ${blocked} bloquée${blocked > 1 ? 's' : ''}` : '')), controls),
    ), h('div', { class: 'k-mikado-layout' }, graph, info))
    const viewport = drawGraph(graph, data, state, showNode, graphId, statusText)
    if (current) showNode(current, data, state)
    else if (data.nodes[0]) showNode(data.nodes.find((node) => node.id === data.root) || data.nodes[0], data, state)
  }

  mikados.push({ idOf, open: (id) => {
    if (src.rows === null) return false
    const data = normalize(src.rows)
    const node = data.nodes.find((candidate) => candidate.id === String(id))
    if (!node) return false
    showNode(node, data, layout(data))
    return true
  } })
  src.subscribe(render)
  return wrap
}

function drawGraph(container, data, state, onNode, graphId, statusText) {
  const ns = 'http://www.w3.org/2000/svg'
  const svg = document.createElementNS(ns, 'svg')
  const content = document.createElementNS(ns, 'g')
  const edgeLayer = document.createElementNS(ns, 'g')
  const nodeLayer = document.createElementNS(ns, 'g')
  const marker = document.createElementNS(ns, 'marker')
  const markerPath = document.createElementNS(ns, 'path')
  const nodeWidth = 220, nodeHeight = 88, xGap = 80, yGap = 28, margin = 34
  const levels = Array.from({ length: state.maxLevel + 1 }, () => [])
  const positions = new Map()
  for (const node of data.nodes) levels[state.level.get(node.id)].push(node)
  const maxRows = Math.max(1, ...levels.map((nodes) => nodes.length))
  const width = margin * 2 + (state.maxLevel + 1) * nodeWidth + state.maxLevel * xGap
  const graphHeight = Math.max(360, margin * 2 + maxRows * nodeHeight + (maxRows - 1) * yGap)
  const view = { scale: 1, x: 0, y: 0 }
  let dragging = false, moved = false, startX = 0, startY = 0, startPanX = 0, startPanY = 0
  const svgEl = (tag, attrs = {}, text) => {
    const el = document.createElementNS(ns, tag)
    for (const [key, value] of Object.entries(attrs)) if (value != null) el.setAttribute(key, value)
    if (text != null) el.textContent = text
    return el
  }
  const apply = () => content.setAttribute('transform', `translate(${view.x} ${view.y}) scale(${view.scale})`)
  const center = () => { view.scale = Math.min(1, Math.max(.35, Math.min(container.clientWidth / width, container.clientHeight / graphHeight) * .9)); view.x = (container.clientWidth / container.clientWidth * width - width * view.scale) / 2; view.y = (graphHeight - graphHeight * view.scale) / 2; apply() }
  const zoomAt = (factor, clientX = container.clientWidth / 2, clientY = container.clientHeight / 2) => {
    const rect = svg.getBoundingClientRect()
    const px = (clientX - rect.left) * width / rect.width
    const py = (clientY - rect.top) * graphHeight / rect.height
    const next = Math.min(2.5, Math.max(.35, view.scale * factor))
    view.x = px - (px - view.x) * next / view.scale
    view.y = py - (py - view.y) * next / view.scale
    view.scale = next
    apply()
  }
  marker.id = `${graphId}-arrow`; marker.setAttribute('viewBox', '0 0 10 10'); marker.setAttribute('refX', '8'); marker.setAttribute('refY', '5'); marker.setAttribute('markerWidth', '5'); marker.setAttribute('markerHeight', '5'); marker.setAttribute('orient', 'auto-start-reverse')
  markerPath.setAttribute('d', 'M 0 0 L 10 5 L 0 10 z')
  marker.append(markerPath)
  const defs = svgEl('defs')
  defs.append(marker)
  svg.setAttribute('viewBox', `0 0 ${width} ${graphHeight}`)
  svg.setAttribute('role', 'img')
  svg.setAttribute('aria-label', 'Arbre Mikado')
  svg.classList.add('k-mikado-svg')
  for (const [level, nodes] of levels.entries()) {
    const totalHeight = nodes.length * nodeHeight + Math.max(0, nodes.length - 1) * yGap
    nodes.forEach((node, row) => {
      const x = margin + level * (nodeWidth + xGap)
      const y = Math.max(margin, (graphHeight - totalHeight) / 2 + row * (nodeHeight + yGap))
      positions.set(node.id, { x, y })
    })
  }
  const nodeText = (group, x, y, value, className, max = 28) => group.append(svgEl('text', { x, y, class: className }, String(value || '').slice(0, max) + (String(value || '').length > max ? '…' : '')))
  for (const node of data.nodes) {
    const target = positions.get(node.id)
    for (const dep of node.dependsOn) {
      const source = positions.get(dep)
      if (!source || !target) continue
      const x1 = source.x + nodeWidth, y1 = source.y + nodeHeight / 2, x2 = target.x, y2 = target.y + nodeHeight / 2, bend = Math.max(30, (x2 - x1) / 2)
      edgeLayer.append(svgEl('path', { d: `M${x1},${y1} C${x1 + bend},${y1} ${x2 - bend},${y2} ${x2},${y2}`, class: 'k-mikado-edge', 'marker-end': `url(#${graphId}-arrow)` }))
    }
  }
  for (const node of data.nodes) {
    const { x, y } = positions.get(node.id)
    const group = svgEl('g', { class: `k-mikado-node ${node.status || 'todo'}`, 'data-board-id': node.id, tabindex: '0', role: 'button', 'aria-label': node.label || node.id })
    group.append(svgEl('rect', { x, y, width: nodeWidth, height: nodeHeight, rx: 9, class: 'k-mikado-node-box' }))
    nodeText(group, x + 12, y + 19, statusText[node.status] || node.status || 'À faire', 'k-mikado-node-status')
    nodeText(group, x + 12, y + 42, node.label || node.title || node.id, 'k-mikado-node-label', 26)
    nodeText(group, x + 12, y + 62, `${node.repo || 'Repo non précisé'}${node.commit ? ` · ${node.commit.sha || 'commit'}` : ''}`, 'k-mikado-node-meta', 31)
    if (node.dependsOn.length) nodeText(group, x + 12, y + 79, `${node.dependsOn.length} prérequis`, 'k-mikado-node-deps')
    group.addEventListener('click', (event) => { if (!moved) onNode(node, data, state); event.stopPropagation() })
    group.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onNode(node, data, state) } })
    nodeLayer.append(group)
  }
  content.append(edgeLayer, nodeLayer)
  svg.append(defs, content)
  const controls = { zoomBy: (factor) => zoomAt(factor), reset: () => { view.scale = 1; view.x = 0; view.y = 0; apply() }, center }
  const clearNativeSelection = () => window.getSelection()?.removeAllRanges()
  svg.addEventListener('selectstart', (event) => event.preventDefault())
  svg.addEventListener('dragstart', (event) => event.preventDefault())
  svg.addEventListener('wheel', (event) => { event.preventDefault(); zoomAt(event.deltaY < 0 ? 1.12 : 1 / 1.12, event.clientX, event.clientY) }, { passive: false })
  svg.addEventListener('pointerdown', (event) => {
    if (event.target.closest?.('.k-mikado-node')) return
    clearNativeSelection()
    dragging = true
    moved = false
    startX = event.clientX
    startY = event.clientY
    startPanX = view.x
    startPanY = view.y
    svg.setPointerCapture(event.pointerId)
    svg.classList.add('dragging')
    document.body.classList.add('k-mikado-panning')
  })
  svg.addEventListener('pointermove', (event) => { if (!dragging) return; moved ||= Math.abs(event.clientX - startX) + Math.abs(event.clientY - startY) > 4; if (moved) clearNativeSelection(); view.x = startPanX + (event.clientX - startX) * width / svg.clientWidth / view.scale; view.y = startPanY + (event.clientY - startY) * graphHeight / svg.clientHeight / view.scale; apply() })
  svg.addEventListener('pointerup', (event) => { if (!dragging) return; dragging = false; if (svg.hasPointerCapture(event.pointerId)) svg.releasePointerCapture(event.pointerId); svg.classList.remove('dragging'); document.body.classList.remove('k-mikado-panning'); setTimeout(() => { moved = false }, 0) })
  svg.addEventListener('pointercancel', (event) => { dragging = false; if (svg.hasPointerCapture(event.pointerId)) svg.releasePointerCapture(event.pointerId); svg.classList.remove('dragging'); document.body.classList.remove('k-mikado-panning') })
  put(container, svg)
  requestAnimationFrame(center)
  return controls
}

function installKeys() {
  if (installKeys.done) return
  installKeys.done = true
  document.body.classList.add('k-review')
  document.addEventListener('keydown', (e) => {
    const t = e.composedPath()[0]
    if (e.metaKey || e.ctrlKey || e.altKey || t.closest?.('input, textarea, select, [contenteditable]') || t.isContentEditable) return
    if (!review) return
    if (e.key === 'ArrowDown' || e.key === 'j') { e.preventDefault(); review.next() }
    else if (e.key === 'ArrowUp' || e.key === 'k') { e.preventDefault(); review.prev() }
    else if (/^[1-9]$/.test(e.key)) {
      const btn = document.querySelectorAll('.k-detail .actions .k-btn')[Number(e.key) - 1]
      if (btn && !btn.disabled) { e.preventDefault(); btn.click() }
    }
  })
}

export function actionButton(name, params = {}, { label, mount = true, advance = true, onDone, onFail } = {}) {
  const spec = ctx.actions[name]
  if (!spec) throw new Error(`unknown action ${name}`)
  const text = label || spec.label || name
  const btn = h('button', { class: 'k-btn', 'data-board-id': `action:${name}` }, text)
  let armed = false
  btn.onclick = async (e) => {
    e.stopPropagation()
    const p = typeof params === 'function' ? params() : params
    if (spec.confirm && !armed) {
      armed = true
      btn.classList.add('confirm')
      btn.textContent = `${fill(spec.confirm, p)} — confirmer`
      setTimeout(() => { armed = false; btn.classList.remove('confirm'); btn.textContent = text }, 5000)
      return
    }
    armed = false
    btn.classList.remove('confirm')
    btn.disabled = true
    btn.textContent = `${text}…`
    try {
      const r = await post('action', 'POST', { name, params: p, confirmed: !!spec.confirm })
      toast(`${text} : ${r.ok ? 'ok' : `échec (${r.code})`}${r.output ? `\n${r.output}` : ''}`, r.ok ? 'good' : 'critical', r.ok ? (r.output ? 7000 : 3000) : 12000)
      if (r.ok && advance && btn.closest('.k-detail')) emit('acted', { name, params: p })
      if (r.ok) onDone?.(r, p); else onFail?.(r, p)
    } catch (err) {
      toast(`${text} : ${err.message}`, 'critical', 12000)
      onFail?.(err, p)
    } finally {
      btn.disabled = false
      btn.textContent = text
    }
  }
  return mount ? place(btn) : btn
}

export function jobButton(name, items, { label, mount = true, confirm } = {}) {
  const text = label || `${name} ▸`
  const btn = h('button', { class: 'k-btn', 'data-board-id': `job:${name}` }, text)
  let armed = false
  btn.onclick = async (e) => {
    e.stopPropagation()
    const list = typeof items === 'function' ? items() : items
    if (!list.length) return toast('Rien à mettre en file.', 'warning')
    if (confirm && !armed) {
      armed = true
      btn.classList.add('confirm')
      btn.textContent = `${typeof confirm === 'function' ? confirm(list) : typeof confirm === 'string' ? confirm : `${list.length} élément${list.length > 1 ? 's' : ''}`} — confirmer`
      setTimeout(() => { armed = false; btn.classList.remove('confirm'); btn.textContent = text }, 5000)
      return
    }
    armed = false
    btn.classList.remove('confirm')
    btn.textContent = text
    try { await post('jobs', 'POST', { name, items: list, confirmed: !!confirm }); toast(`${list.length} en file : ${name}`, 's1', 3000) } catch (err) { toast(err.message, 'critical') }
  }
  return mount ? place(btn) : btn
}

export function jobs(name, { title, describe = (p) => Object.values(p).join(' ') } = {}) {
  const el = place(h('section', { class: 'k-section k-jobs', 'data-board-id': `jobs:${name}` }))
  const render = (all) => {
    const j = all[name] || { queue: [], running: null, done: [], failed: [] }
    const total = j.queue.length + (j.running ? 1 : 0) + j.done.length + j.failed.length
    const pct = total ? Math.round(((j.done.length + j.failed.length) / total) * 100) : 0
    put(el,
      h('h2', {}, title || name),
      h('div', { class: 'row' },
        h('div', { class: 'bar' }, h('i', { style: { width: `${pct}%` } })),
        h('span', {}, `${j.done.length} ok · ${j.failed.length} en échec · ${j.queue.length} en file`),
        j.queue.length ? h('button', { class: 'k-btn', onclick: () => post('jobs', 'POST', { name, op: 'cancel' }) }, 'Vider la file') : null,
        j.pausedUntil ? h('button', { class: 'k-btn', onclick: () => post('jobs', 'POST', { name, op: 'resume' }) }, 'Reprendre') : null),
      j.pausedUntil ? h('div', { class: 'muted' }, `En pause jusqu'à ${new Date(j.pausedUntil).toLocaleTimeString('fr-FR')} (blocage temporaire)`) : null,
      j.running ? h('div', {}, h('b', {}, describe(j.running.params)), ' ', h('span', { class: 'muted' }, `${fmt.ago(j.running.since)} · ${j.running.progress || '…'}`)) : null,
      j.failed.length ? h('details', {}, h('summary', {}, `Échecs (${j.failed.length})`), h('ul', {}, ...j.failed.slice().reverse().map((f) => h('li', {}, h('b', {}, describe(f.params)), ` — code ${f.code} : ${f.output}`)))) : null,
      j.done.length ? h('details', {}, h('summary', {}, `Terminés (${j.done.length})`), h('ul', {}, ...j.done.slice().reverse().map((d) => h('li', {}, h('b', {}, describe(d.params)), d.output ? ` — ${d.output}` : '')))) : null,
    )
  }
  render(jobState)
  on('jobs', render)
  return el
}
export const jobsState = () => jobState

export function note(id, { mount = true, placeholder = 'Note…' } = {}) {
  const ta = h('textarea', { placeholder, 'data-board-id': `note:${id}` })
  const saved = h('div', { class: 'saved' })
  const el = h('div', { class: 'k-note' }, ta, saved)
  const show = (all) => {
    if (document.activeElement === ta) return
    ta.value = all?.[id]?.text || ''
    saved.textContent = all?.[id] ? `Enregistrée ${fmt.ago(all[id].updatedAt)}` : ''
  }
  let timer = null
  ta.oninput = () => {
    clearTimeout(timer)
    saved.textContent = '…'
    timer = setTimeout(() => post('notes', 'PUT', { id, text: ta.value }).then(() => { saved.textContent = 'Enregistrée' }).catch((e) => { saved.textContent = e.message }), 600)
  }
  loadNotes().then(show)
  on('notes', show)
  return mount ? place(el) : el
}
export const notesOf = () => loadNotes()
function loadNotes() {
  notes ??= api('notes').catch(() => ({}))
  return notes
}

const SERIES = ['--s1', '--s2', '--s3', '--s4', '--s5', '--s6', '--s7', '--s8']

export function chart(src, { x, y, type = 'line', title, height = 220, format = fmt.num, labels = {} } = {}) {
  const ys = Array.isArray(y) ? y : [y]
  const el = place(h('div', { class: 'k-chart', 'data-board-id': `chart:${title || ys.join(',')}` }))
  const tip = h('div', { class: 'k-tip', style: { display: 'none' } })
  let rows = []
  const draw = () => {
    const direct = type === 'line' && ys.length > 1 && ys.length <= 4
    const W = Math.max(280, el.clientWidth || 600), H = height, m = { l: 48, r: direct ? 16 + 7 * Math.max(...ys.map((k) => (labels[k] || k).length)) : 12, t: 8, b: 24 }
    const iw = W - m.l - m.r, ih = H - m.t - m.b
    const data = type === 'line' ? [...rows].sort((a, b) => (a[x] < b[x] ? -1 : 1)) : rows
    const max = Math.max(0, ...data.flatMap((r) => ys.map((k) => Number(r[k]) || 0)))
    const step = niceStep(max / 4 || 1), top = Math.ceil(max / step) * step || step
    const yPos = (v) => m.t + ih - (v / top) * ih
    const ns = 'http://www.w3.org/2000/svg'
    const s = (tag, attrs, ...kids) => { const e = document.createElementNS(ns, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); e.append(...kids); return e }
    const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, height: H, role: 'img', 'aria-label': title || ys.join(', ') })
    for (let v = 0; v <= top + 1e-9; v += step) {
      svg.append(s('line', { class: v === 0 ? 'axis' : 'grid', x1: m.l, x2: W - m.r, y1: yPos(v), y2: yPos(v) }))
      svg.append(s('text', { x: m.l - 6, y: yPos(v) + 4, 'text-anchor': 'end' }, format(v)))
    }
    const n = data.length
    const every = Math.max(1, Math.ceil(n / Math.floor(iw / 70)))
    if (type === 'bar') {
      const band = iw / Math.max(1, n), gap = 2
      const bw = Math.max(2, (band - 8) / ys.length - gap)
      data.forEach((r, i) => {
        ys.forEach((k, j) => {
          const v = Number(r[k]) || 0
          const bx = m.l + i * band + 4 + j * (bw + gap), by = yPos(v), bh = Math.max(0, yPos(0) - by)
          svg.append(s('path', { d: roundTop(bx, by, bw, bh, Math.min(4, bw / 2)), fill: `var(${SERIES[j % 8]})` }))
        })
        if (i % every === 0) svg.append(s('text', { x: m.l + i * band + band / 2, y: H - 6, 'text-anchor': 'middle' }, short(r[x])))
      })
      svg.addEventListener('mousemove', (e) => {
        const px = (e.offsetX / el.clientWidth) * W
        const i = Math.floor((px - m.l) / band)
        showTip(e, data[i])
      })
    } else {
      const xPos = (i) => m.l + (n <= 1 ? iw / 2 : (i / (n - 1)) * iw)
      ys.forEach((k, j) => {
        const d = data.map((r, i) => `${i ? 'L' : 'M'}${xPos(i).toFixed(1)},${yPos(Number(r[k]) || 0).toFixed(1)}`).join('')
        svg.append(s('path', { d, fill: 'none', stroke: `var(${SERIES[j % 8]})`, 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }))
        if (ys.length > 1 && ys.length <= 4 && n) svg.append(s('text', { class: 'lbl', x: xPos(n - 1) + 4, y: yPos(Number(data[n - 1][k]) || 0) + 4 }, labels[k] || k))
      })
      data.forEach((r, i) => { if (i % every === 0) svg.append(s('text', { x: xPos(i), y: H - 6, 'text-anchor': 'middle' }, short(r[x]))) })
      const hair = s('line', { class: 'hair', y1: m.t, y2: m.t + ih, x1: 0, x2: 0, opacity: 0 })
      svg.append(hair)
      svg.addEventListener('mousemove', (e) => {
        const px = (e.offsetX / el.clientWidth) * W
        const i = Math.max(0, Math.min(n - 1, Math.round(((px - m.l) / iw) * (n - 1))))
        hair.setAttribute('x1', xPos(i)); hair.setAttribute('x2', xPos(i)); hair.setAttribute('opacity', 1)
        showTip(e, data[i])
      })
    }
    svg.addEventListener('mouseleave', () => { tip.style.display = 'none'; svg.querySelector('.hair')?.setAttribute('opacity', 0) })
    const legend = ys.length > 1 ? h('div', { class: 'k-legend' }, ...ys.map((k, j) => h('span', {}, h('i', { style: { background: `var(${SERIES[j % 8]})` } }), labels[k] || k))) : null
    put(el, title ? h('h2', {}, title) : '', legend || '', svg, tip)
  }
  function showTip(e, r) {
    if (!r) { tip.style.display = 'none'; return }
    put(tip, h('b', {}, String(r[x])), ...ys.map((k, j) => h('div', {}, h('span', { style: { color: `var(${SERIES[j % 8]})` } }, '■ '), `${labels[k] || k} : ${format(Number(r[k]) || 0)}`)))
    tip.style.display = 'block'
    const left = Math.min(e.offsetX + 12, el.clientWidth - 160)
    tip.style.left = `${left}px`
    tip.style.top = `${e.offsetY + 12}px`
  }
  src.subscribe((r) => { rows = Array.isArray(r) ? r : []; draw() })
  new ResizeObserver(() => rows.length && draw()).observe(el)
  return el
}
function niceStep(v) {
  const p = 10 ** Math.floor(Math.log10(v)), f = v / p
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p
}
const short = (v) => { const s = String(v ?? ''); return /^\d{4}-\d{2}-\d{2}/.test(s) ? s.slice(5, 10) : s.length > 12 ? s.slice(0, 11) + '…' : s }
function roundTop(x, y, w, hgt, r) {
  if (hgt <= 0) return ''
  r = Math.min(r, hgt)
  return `M${x},${y + hgt}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + hgt}Z`
}

export function errors(src) {
  const el = place(h('div', {}))
  src.subscribe((_, meta) => {
    put(el, meta?.error ? h('div', { class: 'k-error' }, `${src.name} : ${meta.error.access ? 'accès à refaire' : `la commande a échoué${meta.error.code ? ` (code ${meta.error.code})` : ''}`}${meta.fetchedAt ? ' — données précédentes affichées' : ''}`, h('pre', {}, meta.error.stderr || '')) : '')
  })
  return el
}

export function start(options) {
  ctx = options
  const root = document.getElementById('board')
  root.append(h('div', { class: 'k-top' }, h('a', { class: 'k-home', href: '/', title: 'Retour aux boards' }, '← Boards'), h('h1', {}, options.title), h('div', { class: 'k-sources' }), themeToggle(options.theme)))
  if (new URLSearchParams(location.search).has('embed')) embed()

  if (options.thumb) { document.documentElement.classList.add('k-thumb'); return }

  import('./paste.js').then((m) => { document.head.append(h('style', {}, m.CSS)); m.installPaste({ toast }) }).catch(() => {})
  Board.connect({
    board: options.board,
    title: options.title,
    state: () => ({
      selected: [...store.selected], open: store.current?.id ?? null, filters: store.filters,
      sources: Object.fromEntries([...sources.values()].map((s) => [s.name, { rows: Array.isArray(s.rows) ? s.rows.length : null, fetchedAt: s.meta.fetchedAt ?? null, error: s.meta.error?.stderr ?? null }])),
    }),
    actions: {
      openItem({ id }) {
        for (const t of tables) { const row = t.src.rows?.find((r) => String(t.idOf(r)) === String(id)); if (row) return store.open(t.idOf(row), row) }
        for (const m of mikados) if (m.open(id)) return
        throw new Error(`no row ${id}`)
      },
      select({ ids = [] }) { store.select(ids) },
      setFilter({ text = '', facet, value }) { for (const f of filterSources) { if (facet) f.setFacet(facet, value); else f.setSearch(text) } },
      refresh({ name } = {}) { for (const s of sources.values()) if (!name || s.name === name) s.load(true) },
    },
    onEvent(ev) {
      if (ev.type === 'source') {
        const s = sources.get(`${ev.name}|${JSON.stringify(ev.params || {})}`)
        if (s) apply(s, ev.data)
      }
      if (ev.type === 'jobs') { jobState = ev.jobs; emit('jobs', jobState) }
      if (ev.type === 'notes') { notes = Promise.resolve(ev.notes); emit('notes', ev.notes) }
    },
  })
  if (options.jobs?.length) api('jobs').then((j) => { jobState = j; emit('jobs', j) }).catch(() => {})
}

function embed() {
  const doc = document.documentElement
  doc.classList.add('k-embed')
  document.head.append(h('style', {}, '.k-embed #board > .k-top, .k-embed #board-bridge { display: none !important; } .k-embed body { padding-top: 6px; }'))
  let host = null
  try { host = parent !== window ? parent.document.documentElement : null } catch {}
  const follow = () => {
    const t = host?.dataset.theme ?? new URLSearchParams(location.search).get('theme')
    if (validTheme(t)) doc.dataset.theme = t; else delete doc.dataset.theme
  }
  follow()
  if (host) new MutationObserver(follow).observe(host, { attributes: true, attributeFilter: ['data-theme'] })
  if (parent === window) return
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return
    const t = document.activeElement, typing = t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)
    if (pop) return
    if (typing && t.value) { t.blur(); return }
    parent.postMessage({ cv: 'unzoom' }, location.origin)
  }, true)
}
