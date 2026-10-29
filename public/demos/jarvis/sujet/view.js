// Snapshot of jarvis boards/sujet/view.js @ 39e5c46 (comments removed, UI in English), by src/app/demos/jarvis/_snapshot/snapshot.mjs: do not edit.
export const parts = (subject) => {
  const i = subject.indexOf('/')
  return i < 0 ? { space: null, name: subject } : { space: subject.slice(0, i), name: subject.slice(i + 1) }
}

export const plain = (t) => String(t ?? '').replace(/\*\*|__|`/g, '').replace(/^#+\s*/gm, '').replace(/\s+/g, ' ').trim()

export function gist(text, max = 220) {
  const lines = String(text ?? '').split('\n').filter((l) => !/^\s*(❓|👉|✅)/.test(l))
  const t = plain(lines.join('\n'))
  if (t.length <= max) return t
  const cut = t.slice(0, max), end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf(': '))
  return end > max * 0.5 ? cut.slice(0, end + 1).trim() : cut.trimEnd() + '…'
}

export function ago(ms, now = Date.now()) {
  if (!ms) return ''
  const s = Math.max(0, Math.round((now - ms) / 1000))
  if (s < 60) return `${s} s`
  if (s < 3600) return `${Math.round(s / 60)} min`
  if (s < 86400) return `${Math.round(s / 3600)} h`
  return `${Math.round(s / 86400)} j`
}

const TICKET = /^[a-z]+-\d+$/i

export const ticketKey = (name) => { const n = String(name ?? '').trim(); return TICKET.test(n) ? n.toUpperCase() : n.toLowerCase() }

export function ticketFor(name, has) {
  const k = ticketKey(name)
  if (!k) return null
  return has(k) ?? (k.includes('-') ? has(k.replace(/-[a-z0-9]+$/, '')) : undefined) ?? null
}
const n = (k, one, many) => `${k} ${k > 1 ? many : one}`

export function agentState(a, waits = []) {
  const w = waits.find((x) => x.sid === a.sid)
  if (w?.kind === 'question' || a.status === 'waiting' || a.waitingFor) return 'waiting'
  if (a.review > 0) return 'review'
  if (a.status === 'busy' || a.status === 'running') return 'running'
  return 'done'
}

export function list(v, p = null, pending = [], now = Date.now()) {
  const waits = v.waits ?? [], agents = v.agents ?? []
  const tickets = p ? [...p.running, ...p.ready, ...p.after, ...p.refine] : []
  const byId = new Map(tickets.map((t) => [t.id, t]))

  const boundTo = new Map(pending.filter((x) => x.sid && !x.t.free).map((x) => [x.sid, x.t]))
  const ticketOf = (a) => boundTo.get(a.sid) ?? ticketFor(a.name, (k) => byId.get(k))
  const attention = [], running = []
  for (const a of agents) {
    const state = agentState(a, waits), w = waits.find((x) => x.sid === a.sid), t = ticketOf(a)
    const row = { key: `agent:${a.sid}`, sid: a.sid, node: { kind: 'agent', state }, name: t?.id ?? a.name, title: t?.title ?? '', aside: ago(a.since, now), since: a.since ?? 0 }
    if (state === 'waiting') {
      const asked = String(w?.title ?? '').match(/ attend : (.*)$/)?.[1]
      attention.push({ ...row, rank: 0, big: true, question: w?.kind === 'question', ctx: asked && asked !== 'an answer' ? asked : a.waitingFor ?? gist(w?.detail ?? a.last) ?? '' })
    } else if (state === 'review') {
      attention.push({ ...row, rank: 1, big: true, ctx: [n(a.review, 'commit to review', 'commits to review'), gist(a.last, 140)].filter(Boolean).join(' · ') })
    } else if (state === 'done') {
      const step = w?.kind === 'etape' || w?.kind === 'fini'
      attention.push({ ...row, rank: 2, big: true, step, ticket: step && (TICKET.test(a.name ?? '') || t?.id === ticketKey(a.name)) ? ticketKey(a.name) : null, ctx: gist(w?.detail ?? a.last) || 'handed back' })
    } else running.push({ ...row, ctx: gist(a.last, 160) || (t ? 'starting…' : 'working') })
  }
  attention.sort((x, y) => x.rank - y.rank || y.since - x.since)

  for (const x of pending.filter((x) => !x.sid)) running.unshift({ key: `launching:${x.t.id}`, node: { kind: 'agent', state: 'running' }, name: x.t.id, title: x.t.title ?? '', aside: ago(x.at, now), ctx: 'starting…' })
  const held = new Set([...agents.map(ticketOf).filter(Boolean).map((t) => t.id), ...pending.map((x) => x.t.id)])
  const tk = (t, state, ctx) => ({ key: `ticket:${t.id}`, t, node: { kind: 'ticket', state }, name: t.id, title: t.title, aside: '', ctx })
  const free = (l) => (l ?? []).filter((t) => !held.has(t.id))
  const blockedNow = (t) => /block|bloqu/i.test(t.state ?? '')
  const launch = [...free(p?.ready).map((t) => tk(t, 'launch', t.summary || t.title)),
    ...free(p?.running).filter((t) => !blockedNow(t)).map((t) => tk(t, 'launch', `${t.state}, no agent`))]
  const refine = free(p?.refine).map((t) => tk(t, 'refine', t.missing?.length ? `missing: ${t.missing.join(', ')}` : t.summary || 'to reread'))
  const blocked = [...free(p?.after).map((t) => tk(t, 'blocked', `after ${t.blockers.join(', ')}`)),
    ...free(p?.running).filter(blockedNow).map((t) => tk(t, 'blocked', t.summary || t.state))]
  const closed = (v.closed ?? []).map((a) => ({ key: `closed:${a.sid}`, sid: a.sid, node: { kind: 'agent', state: 'closed' }, name: a.name, title: '', aside: ago(a.endedAt, now), ctx: '' }))
  return { attention, running, launch, refine, blocked, closed }
}

export function linkCard(url) {
  let u
  try { u = new URL(url) } catch { return null }
  const host = u.hostname.replace(/^www\./, ''), path = u.pathname.split('/').filter(Boolean)
  const known = {
    'linear.app': () => ({ src: 'Linear', name: path.find((x) => TICKET.test(x))?.toUpperCase() ?? path.at(-1) ?? 'Linear' }),
    'github.com': () => ({ src: 'GitHub', name: `${path[1] ?? ''}${path[2] === 'pull' ? ` #${path[3]}` : path[2] === 'issues' ? ` #${path[3]}` : path[2] === 'commit' ? ` ${String(path[3]).slice(0, 8)}` : ''}` }),
    'app.slack.com': () => ({ src: 'Slack', name: 'message' }),
    'example.slack.com': () => ({ src: 'Slack', name: 'thread' }),
    'figma.com': () => ({ src: 'Figma', name: decodeURIComponent(path[2] ?? 'mockup').replace(/-/g, ' ') }),
  }[host]
  const k = known?.() ?? { src: host, name: decodeURIComponent(path.at(-1) ?? host).replace(/[-_]/g, ' ').slice(0, 60) }
  return { url, host, badge: (k.src[0] ?? '?').toUpperCase(), ...k }
}
export const URLS = /https?:\/\/[^\s<>"')\]]+/g

const tk = (t) => `${t.id} ${t.title} (${t.url})`
const plus = (extra) => (extra?.trim() ? `\n\n${extra.trim()}` : '')
export const PROMPT = {

  take: (t, extra) => `${tk(t)}: take this ticket (agent-ready label), end to end. Name yourself ${t.id}, move it to In Progress (tk state), code from its description (repo, entry point, done criterion), verify, commit. If it lists steps (\`- [ ]\`), check each one in the ticket once done; another agent already on it: take a free step, mark it “← your name” and name yourself ${t.id}-<step word>. Other agents run in parallel on the subject's other tickets: stay out of their area.${plus(extra)}`,

  refine: (t, extra) => `${tk(t)}: refine this ticket with me (grill it), until its description states the repo, the entry point in the code and the done criterion. Complete the description (tk append, never replace), then set the label (tk label ${t.id} +agent-ready). Do not code.${plus(extra)}`,

  sort: (rows) => `Sort the subject's pile (${rows.length} tickets without the agent-ready label: ${rows.map((r) => r.id).join(', ')}). For each, read it (\`tk show\`): if its description already states the repo, the entry point and the done criterion, set the label (\`tk label <name> +agent-ready\`); otherwise touch nothing. Give me the others grouped by what they miss (one line each). Do not code, rewrite no description.`,
}
