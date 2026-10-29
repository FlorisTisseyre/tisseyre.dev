// Snapshot of jarvis boards/cerveau/marks.js @ 39e5c46 (comments removed, UI in French, as in Jarvis), by src/demos/jarvis/_snapshot/snapshot.mjs: do not edit.
export const agent = (n) => n.kind === 'agent' || n.kind === 'worker'
export const service = (n) => n.kind === 'organ' && n.id !== 'organ:memoire'
export const living = (n) => agent(n) || service(n)

export const ticket = (n) => n.kind === 'ticket'

export function mark(n) {
  if (service(n)) return n.state === 'waiting' ? 'ask' : n.state === 'down' ? 'down' : n.state === 'idle' ? 'idle' : null
  if (ticket(n)) return ['launch', 'refine', 'blocked'].includes(n.state) ? n.state : 'refine'
  if (!agent(n)) return null
  return n.state === 'waiting' || n.state === 'down' ? 'ask' : n.state === 'review' ? 'eye'
    : n.state === 'running' ? 'run' : n.state === 'closed' ? 'closed' : 'done'
}

export const asks = (n) => ['ask', 'eye', 'down'].includes(mark(n))
export const hollow = (n) => ['idle', 'closed', 'launch', 'refine', 'blocked'].includes(mark(n))
