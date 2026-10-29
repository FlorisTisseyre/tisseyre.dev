// The demo's own layer over the real brain page: a badge that says what this is, a short guided tour (skippable,
// re-openable), the world's notices as toasts, and on a phone a tab bar (brain · agents · card) to reach the side
// columns the page hides below 1100 px. It drives the page only the way the page itself listens: postMessage
// { cv: 'select' | 'zoom' | 'unzoom' } (what a board in the slot sends) and window.__cv (positions, state).

import { h, toast } from '../kit/kit.js'
import { SID } from './world.js'

const board = document.getElementById('board')
const top = board.querySelector('.k-top')
const html = document.documentElement
const mobile = () => matchMedia('(max-width: 1100px)').matches
const send = (m) => postMessage(m, location.origin)
const store = { get: (k) => { try { return localStorage.getItem(k) } catch { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch {} } }

// ---- the badge and the tour button, in the page's top bar ------------------------------------------------------------
const tourBtn = h('button', { class: 'jv-tourbtn', 'data-board-id': 'demo:tour', title: 'A two-minute tour of the brain' }, '▶ Tour')
const badge = h('span', { class: 'jv-badge', title: 'The real Jarvis boards (brain, subject, commit review) on a fictional world. The agents are scripted: no model runs here, every button answers what it would do.' },
  h('i'), h('b', {}, 'Live demo'), h('span', {}, ' · fictional data, scripted agents'))
top.querySelector('h1')?.after(badge, tourBtn)
tourBtn.onclick = () => tour.open(0)
badge.onclick = () => tour.open(0)

// ---- notices of the world (a trigger fired…) -----------------------------------------------------------------------
const world = window.__jarvisDemo?.world
let told = 0
setInterval(() => { const list = world?.toasts ?? []; while (told < list.length) { const [text, tone] = list[told++]; toast(text, tone, 7000) } }, 1000)

// ---- the tour -------------------------------------------------------------------------------------------------------
const select = (id) => send({ cv: 'select', id })
const unselect = () => dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
const fit = () => { const c = board.querySelector('.cv-center canvas'); if (c) { const r = c.getBoundingClientRect(); c.dispatchEvent(new MouseEvent('dblclick', { clientX: r.left + 8, clientY: r.top + 8, bubbles: true })) } }
const zoomed = () => window.__cv?.state().zoomed
// back to the whole map: the zoom first (a message), then the selection, then the camera
const home = () => { send({ cv: 'unzoom' }); setTimeout(unselect, 80); setTimeout(fit, 160) }
// the review, opened in the narrow slot, folds its files: the tour unfolds the first one once full size (its summary's click)
const openDiff = () => { const f = [...board.querySelectorAll('.cv-slot-body iframe')].find((x) => x.classList.contains('on')); const d = f?.contentDocument?.querySelector('.rv-file:not([open]) > summary'); if (d && zoomed()) d.click() }

const STEPS = [
  {
    title: 'Jarvis: an IDE above agents',
    body: [
      'Floris built Jarvis in six weeks on top of Claude Code, to run many agents in parallel without losing track: 15 mods on the plugin API, a daemon (jarvisd), about 37 frugal CLIs, and this brain.',
      'What you see is the real interface — the same page code — on a fictional world: a made-up grocery shop (northwind), side projects (studio), a garden. The agents are scripted, so nothing here costs a token.',
    ],
    target: null, tab: 'graph', go: home,
  },
  {
    title: 'The brain',
    body: [
      'jarvisd is the orange hexagon at the centre; each ring is a space, each dot a subject, each diamond an agent in its space\'s colour. The sign inside says where an agent stands: ⚡ works, ? waits for you, an eye: commits to review, ✓ your turn.',
      'Only what waits for your gesture pulses. The left column is the same list in words. Watch the comets: an agent calling a tool lights it on the pale belt of mods, skills and CLIs.',
    ],
    target: '.cv-center', tab: 'graph', go: home,
  },
  {
    title: 'An agent asks — with a card',
    body: [
      'NW-212 finished its work and needs one decision. Instead of a wall of text it shows a card (the show tool of the bridge mod): two options, pros and cons, the recommended one marked.',
      'Pick one: the answer goes back to the agent and it carries on, live in this card. The box under it steers any agent mid-turn.',
    ],
    target: '.cv-side.r', tab: 'card', go: () => { send({ cv: 'unzoom' }); select(`agent:${SID.flag}`) },
  },
  {
    title: 'A subject: one list',
    body: [
      'Each subject has its board: what waits for you first, then what runs, then the tickets — ▶ ready to launch, a funnel to refine, a no-entry sign when blocked — each drawn as the agent it will become.',
      'Click NW-219 and Launch: in the real Jarvis that starts a Claude Code session on the ticket, in its own terminal tab. Here a scripted agent appears in the graph.',
    ],
    target: '.cv-side.r', tab: 'card', go: () => { send({ cv: 'unzoom' }); select('subject:northwind/checkout') },
  },
  {
    title: 'Proof before code',
    body: [
      'Floris does not read an agent\'s code first. An independent judge — a model with no context — reads every agent commit, sets the attention it deserves (nothing to see, skim, careful read) and asks the agent for proofs: tests, real calls, edge cases, measures. Then it asks Floris only what the proofs cannot settle.',
      'Real figures: 210 agent commits judged by the model across 19 repos since October 6; the judge recalibrated on 15 replayed reviews. Validate pushes the commit; Send back returns it to the agent.',
    ],
    target: '.cv-side.r', tab: 'card', go: () => { select(`agent:${SID.typo}`); setTimeout(() => { if (!mobile()) send({ cv: 'zoom' }) }, 350); setTimeout(openDiff, 1300) },
  },
  {
    title: 'Over to you',
    body: [
      'Click any node; double-click opens it full size; j and k walk the agents; / searches. The world keeps moving: agents finish, a CI trigger fires about a minute in and launches its own agent, a new commit reaches the review.',
      'Every button answers what it would do in the real Jarvis. The tour is one click away, top left.',
    ],
    target: null, tab: 'graph', go: home,
  },
]

const tour = (() => {
  let at = -1
  const shade = h('div', { class: 'jv-shade', 'data-board-id': 'demo:shade' })
  const ring = h('div', { class: 'jv-ring' })
  const card = h('div', { class: 'jv-card', role: 'dialog', 'aria-live': 'polite', 'data-board-id': 'demo:tourcard' })
  board.append(shade, ring, card)
  const close = () => {
    at = -1
    html.classList.remove('jv-touring')
    store.set('jv-tour', 'seen')
    if (zoomed()) send({ cv: 'unzoom' })
  }
  function place() {
    if (at < 0) return
    const s = STEPS[at]
    const el = s.target && !mobile() ? board.querySelector(s.target) : null
    const r = el?.getBoundingClientRect()
    html.classList.toggle('jv-spot', !!r)
    if (r) Object.assign(ring.style, { left: `${r.left + 4}px`, top: `${r.top + 4}px`, width: `${r.width - 8}px`, height: `${r.height - 8}px` })
    card.style.left = card.style.top = card.style.right = card.style.bottom = ''
    card.classList.toggle('mid', !r && !mobile())
    if (!r || mobile()) return
    const cw = card.offsetWidth, ch = card.offsetHeight, W = innerWidth, H = innerHeight, gap = 18
    let x, y
    if (r.left - gap - cw > 8) { x = r.left - gap - cw; y = r.top + 40 }                 // left of the target
    else if (W - r.right - gap - cw > 8) { x = r.right + gap; y = r.top + 40 }            // right of it
    else { x = r.left + 24; y = r.bottom - ch - 24 }                                     // inside, bottom left
    if (zoomed()) { x = W - cw - 28; y = H - ch - 28 }
    card.style.left = `${Math.max(8, Math.min(W - cw - 8, x))}px`
    card.style.top = `${Math.max(8, Math.min(H - ch - 8, y))}px`
  }
  function show(i) {
    at = Math.max(0, Math.min(STEPS.length - 1, i))
    const s = STEPS[at]
    html.classList.add('jv-touring')
    if (mobile()) tabs.set(s.tab)
    s.go?.()
    const next = h('button', { class: 'jv-next', 'data-board-id': 'demo:next' }, at === STEPS.length - 1 ? 'Explore ✓' : 'Next →')
    next.onclick = () => { if (at === STEPS.length - 1) close(); else show(at + 1) }
    const back = at ? h('button', { class: 'jv-back', 'data-board-id': 'demo:back' }, '←') : null
    if (back) back.onclick = () => show(at - 1)
    const skip = h('button', { class: 'jv-skip', title: 'Close the tour (Esc)', 'data-board-id': 'demo:skip' }, at === STEPS.length - 1 ? '×' : 'Skip')
    skip.onclick = close
    card.replaceChildren(
      h('div', { class: 'jv-k' }, h('span', {}, `Tour · ${at + 1} / ${STEPS.length}`), skip),
      h('h2', {}, s.title), ...s.body.map((p) => h('p', {}, p)),
      h('div', { class: 'jv-acts' }, h('div', { class: 'jv-dots' }, ...STEPS.map((_, k) => h('i', { class: k === at ? 'on' : k < at ? 'past' : '' }))), back, next))
    requestAnimationFrame(place)
    for (const ms of [500, 900, 1300]) setTimeout(place, ms)   // the slot and the zoom move for 450 ms
    next.focus({ preventScroll: true })
  }
  addEventListener('resize', place)
  setInterval(place, 1000)
  // the tour's keys first; the page's own (Esc = unselect) are left alone when the tour is closed
  addEventListener('keydown', (e) => {
    if (at < 0 || !e.isTrusted) return
    if (e.key === 'Escape') { e.stopImmediatePropagation(); close() }
    else if (e.key === 'ArrowRight' || e.key === 'Enter') { e.stopImmediatePropagation(); e.preventDefault(); if (at === STEPS.length - 1) close(); else show(at + 1) }
    else if (e.key === 'ArrowLeft') { e.stopImmediatePropagation(); show(at - 1) }
  }, true)
  shade.onclick = close
  return { open: show, close, get at() { return at } }
})()

// ---- phone: the three columns as tabs --------------------------------------------------------------------------------
const tabs = (() => {
  let cur = 'graph', lastSel = null
  const btn = (id, label) => { const b = h('button', { 'data-tab': id, 'data-board-id': `demo:tab:${id}` }, label); b.onclick = () => set(id); return b }
  const bar = h('nav', { class: 'jv-tabs' }, btn('graph', 'Brain'), btn('agents', 'Agents'), btn('card', 'Card'))
  board.append(bar)
  function set(id) {
    cur = id
    for (const k of ['graph', 'agents', 'card']) html.classList.toggle(`jv-m-${k}`, k === id)
    for (const b of bar.children) b.classList.toggle('on', b.dataset.tab === id)
  }
  set('graph')
  // a pick (graph, list, search) opens its card
  setInterval(() => {
    const sel = window.__cv?.state().selected ?? null
    if (sel !== lastSel) { lastSel = sel; if (sel && mobile() && tour.at < 0) set('card') }
    const waiting = window.__cv?.nodes().filter((n) => n.kind === 'agent' && (n.state === 'waiting' || n.state === 'review')).length ?? 0
    bar.children[1].dataset.n = waiting ? String(waiting) : ''
  }, 300)
  return { set, get cur() { return cur } }
})()

// first visit: the tour opens by itself (not in captures: ?tour=0)
const q = new URLSearchParams(location.search)
if (q.get('tour') === '1' || (q.get('tour') !== '0' && store.get('jv-tour') !== 'seen')) setTimeout(() => tour.open(0), 900)
window.__jvTour = tour
window.__jvTabs = tabs
