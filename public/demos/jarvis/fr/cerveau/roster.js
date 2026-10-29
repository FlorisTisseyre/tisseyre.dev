// Snapshot of jarvis boards/cerveau/roster.js @ 39e5c46 (comments removed, UI in French, as in Jarvis), by src/demos/jarvis/_snapshot/snapshot.mjs: do not edit.
export const RANK = { waiting: 0, review: 0, done: 1, running: 2, idle: 3 }
const rank = (a) => RANK[a.state] ?? 4
const byUrgency = (a, b) => rank(a) - rank(b) || (b.since ?? 0) - (a.since ?? 0)

export function roster(nodes, spaces = []) {
  const byId = new Map(nodes.map((n) => [n.id, n]))
  const groups = new Map()
  for (const a of nodes) {
    if (a.kind !== 'agent' || a.state === 'closed') continue
    const p = byId.get(a.parent)
    if (!groups.has(a.parent)) {
      const label = p?.kind === 'subject' && p.label !== a.space ? `${a.space}/${p.label}` : (p?.label ?? a.space ?? 'ailleurs')
      groups.set(a.parent, { id: a.parent, label, subject: p?.kind === 'subject' ? p.label : null, space: a.space, agents: [] })
    }
    groups.get(a.parent).agents.push(a)
  }
  const out = [...groups.values()]
  for (const g of out) { g.agents.sort(byUrgency); g.rank = rank(g.agents[0]) }
  const at = (g) => { const i = spaces.indexOf(g.space); return i < 0 ? spaces.length : i }
  return out.sort((a, b) => at(a) - at(b) || a.rank - b.rank || byUrgency(a.agents[0], b.agents[0]) || a.label.localeCompare(b.label))
}

export const flat = (groups) => groups.flatMap((g) => g.agents)
