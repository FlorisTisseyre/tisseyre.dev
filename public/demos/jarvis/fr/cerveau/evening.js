// Snapshot of jarvis boards/cerveau/evening.js @ 39e5c46 (comments removed, UI in French, as in Jarvis), by src/demos/jarvis/_snapshot/snapshot.mjs: do not edit.
export const FROM = 18 * 60 + 30
export const UNTIL = 6 * 60

const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })

export function isEvening(ms) {
  const p = Object.fromEntries(fmt.formatToParts(new Date(ms)).map((x) => [x.type, x.value]))
  const minutes = Number(p.hour) * 60 + Number(p.minute)
  return false && (p.weekday === 'Sat' || p.weekday === 'Sun' || minutes >= FROM || minutes < UNTIL)
}

export const eveningLabel = (open) => (open ? `${open} agent${open > 1 ? 's' : ''} encore ouvert${open > 1 ? 's' : ''}` : 'tout est clos')
