// The data layer of the Jarvis boards, played in the browser. The real boards read their sources and run their
// actions through the board hub (`_api/source`, `_api/action`, a websocket for the followed sources); here `fetch` to
// `_api/…` and `window.Board` are answered by the fictional world of world.js. One world per visit: a board embedded
// in the brain (subject, review) uses its parent's, so a gesture in one shows in all.

import { createWorld } from './world.js'

const fromParent = (() => { try { return parent !== window ? parent.__jarvisDemo ?? null : null } catch { return null } })()
const demo = fromParent ?? (() => {
  const world = createWorld()
  const subs = new Set()
  const flush = () => {
    const dirty = world.tick()
    if (!dirty.size) return
    for (const f of [...subs]) { try { f(dirty) } catch { subs.delete(f) } }
  }
  setInterval(flush, 200)
  return { world, subs, flush }
})()
window.__jarvisDemo = demo

// ---- followed sources: pushed again when their topic moved (the hub's `follow`) --------------------------------------
const live = new Map()   // key → { name, params, last }
let conn = null
window.Board = { connect(o) { conn = o }, send() {}, on() {} }
const push = (dirty) => {
  if (!conn) return
  for (const s of live.values()) {
    if (!dirty.has('*') && !dirty.has(demo.world.topic(s.name, s.params))) continue
    const rows = demo.world.source(s.name, s.params)
    const json = JSON.stringify(rows ?? [])
    if (json === s.last) continue
    s.last = json
    conn.onEvent?.({ type: 'source', name: s.name, params: s.params, data: { rows: JSON.parse(json), fetchedAt: new Date().toISOString(), ms: 3 } })
  }
}
demo.subs.add(push)

// ---- the hub's HTTP API ------------------------------------------------------------------------------------------
const realFetch = window.fetch.bind(window)
const reply = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } })
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
window.fetch = async (input, init = {}) => {
  const url = new URL(typeof input === 'string' ? input : input.url, location.href)
  const at = url.pathname.indexOf('_api/')
  if (at < 0) return realFetch(input, init)
  const path = url.pathname.slice(at + 5)
  await wait(30 + Math.random() * 60)
  if (path === 'source') {
    const name = url.searchParams.get('name'), raw = url.searchParams.get('params') || '{}'
    const params = JSON.parse(raw)
    const rows = demo.world.source(name, params)
    if (rows === undefined) return reply({ rows: [], error: { stderr: document.documentElement.lang === 'fr' ? 'absent de la démo' : 'not in the demo', code: 4 } })
    const json = JSON.stringify(rows ?? [])
    live.set(`${name}|${raw}`, { name, params, last: json })
    return reply({ rows: JSON.parse(json), fetchedAt: new Date().toISOString(), ms: 3 })
  }
  if (path === 'action') {
    let body = {}
    try { body = JSON.parse(init.body || '{}') } catch {}
    const r = demo.world.act(body.name, body.params || {})
    queueMicrotask(demo.flush)
    return reply(r)
  }
  if (path === 'jobs') return reply([])
  return reply({ ok: true })
}

// the subject board's live dictation (hush, a local service): nothing to listen to in a demo
window.EventSource = class { constructor() { this.readyState = 2 } close() {} addEventListener() {} removeEventListener() {} }
