// The fictional world of the Jarvis demo, alive: the same shapes as the real sources of the boards (brain, bridge,
// thread, burn, sujet, pile, review), computed in the browser, nothing real. Floris pilots agents in four spaces:
// jarvis (the system itself), northwind (a made-up online grocery shop), studio (side projects), floris (personal).
// Every time is relative to the page load. Agents work through small scripts (a tool, a sentence, a finish), a trigger
// fires, a commit arrives in the review; a gesture of the visitor (answer, allow, launch, validate) moves the world as
// it would move the real one, minus the agent behind it.

const MIN = 60e3, H = 3600e3, S = 1e3

export const SPACES = ['jarvis', 'northwind', 'studio', 'floris']

const SUBJECTS = [
  ['jarvis', 'jarvis', 1, 'The system above the agents: spaces, subjects, triggers, review.'],
  ['northwind/checkout', 'checkout', 0.95, 'One-page checkout, rolling out market by market.'],
  ['northwind/search', 'search', 0.62, 'Typo-tolerant product search.'],
  ['northwind/incidents', 'incidents', 0.45, 'Production incidents, one agent per alert.'],
  ['northwind/i18n', 'i18n', 0.22, 'Store copy in six languages, translated by agents.'],
  ['northwind/adhoc', 'adhoc', 0.1, ''],
  ['studio/flashcards', 'flashcards', 0.78, 'A flashcards app for kids learning to read.'],
  ['studio/writing-desk', 'writing-desk', 0.5, 'A writing workshop: prompts, drafts, feedback.'],
  ['studio/adhoc', 'adhoc', 0, ''],
  ['floris/garden', 'garden', 0.25, 'Vegetable garden planner: sowing calendar by plot.'],
  ['floris/running', 'running', 0, 'Marathon plan, read from the watch exports.'],
  ['floris/adhoc', 'adhoc', 0, ''],
]
const MODS = [
  ['review', "judges agents' commits"], ['guard', 'guards without a process'], ['quota', 'keeps plans in budget'],
  ['board', 'session ↔ boards'], ['handoff', 'session ends and handoff'], ['agent-name', 'one name, three places'],
  ['peers', 'agents of one repo'], ['next-steps', 'leads when a subject opens'], ['evening', 'helps to log off'],
  ['bridge', 'the session talks to jarvisd'], ['statusline', 'status line'],
]
const SKILLS = [
  ['board', 'build a board'], ['retro', 'end-of-session lessons'], ['watch', 'watch a task'],
  ['deploy-prod', 'ship a repo to prod'], ['prod-error-fix', 'triage prod errors'], ['figma', 'Figma export'],
  ['release-notes', 'notes from merged work'], ['translations', 'copy in every language'],
]
const TOOLS = [
  ['tk', 'one pile, two trackers'], ['wip', 'what is left to push'], ['review', "review agents' commits"],
  ['conso', 'plans, account to use'], ['hush', 'mute, dictate'], ['deck', 'Jarvis keys by the Dock'],
  ['ktlo', 'recurring upkeep'], ['sess', 'find a session'], ['kb', 'domain knowledge'], ['slk', 'Slack as me'],
  ['symbol-map', 'shape of a file'], ['flow-map', 'flow of a backend'], ['dt', 'is this commit in prod'],
  ['meeting', 'live meeting register'], ['veille', 'subjects on watch'], ['board', 'board hub'],
  ['pairs', 'peer reviews'], ['wh-sql', 'read-only warehouse SQL'], ['lin', 'tickets, one line each'],
]
const MODULES = [
  ['agents', 'Lists live agent sessions on every account: subject, name, who waits for an answer, who closed in the last 24 h.'],
  ['attention', 'Keeps the queue of what waits for Floris: questions asked, turns just finished.'],
  ['briefs', "Keeps each subject's leads fresh: a model rewrites them only when something moved."],
  ['dictation', 'Dictation from the right ⌘ key, typed into the focused field.'],
  ['pont', 'Each session talks to jarvisd: live turns, questions and cards answered from the brain.'],
  ['radar', 'Sorts Slack and meetings into what needs Floris today.'],
  ['triggers', 'Event → notes concerned → a nudge or a prep task launched in the right subject.'],
  ['usage', 'Burn of the plans, the account to use next.'],
]

export const SID = {
  tax: 'a1c0ffee-0000-4a11-8000-000000000001', flag: 'a1c0ffee-0000-4a11-8000-000000000002', typo: 'a1c0ffee-0000-4a11-8000-000000000003',
  incident: 'a1c0ffee-0000-4a11-8000-000000000004', audio: 'a1c0ffee-0000-4a11-8000-000000000005', essay: 'a1c0ffee-0000-4a11-8000-000000000006',
  zoom: 'a1c0ffee-0000-4a11-8000-000000000007', perm: 'a1c0ffee-0000-4a11-8000-000000000008', garden: 'a1c0ffee-0000-4a11-8000-000000000009',
  i18n: 'a1c0ffee-0000-4a11-8000-00000000000a', ci: 'a1c0ffee-0000-4a11-8000-00000000000b', radar: 'a1c0ffee-0000-4a11-8000-0000000000f1',
}
let nextSid = 0x20
const newSid = () => `a1c0ffee-0000-4a11-8000-${String((nextSid++).toString(16)).padStart(12, '0')}`

// ---- the tool calls agents make, and the node of the graph each one lights (the comets) ----------------------------
// [name, summary, input, result, node of the belt or null]
const T = {
  tk: (what, res = 'Ready · agent-ready') => ['Bash', `tk show ${what}`, { command: `tk show ${what}` }, res, 'tool:tk'],
  kb: (what, res) => ['Bash', `kb search ${what}`, { command: `kb search '${what}'` }, res, 'tool:kb'],
  kbNote: (key, res = 'noted') => ['Bash', `kb note ${key}`, { command: `kb note ${key} "…" --source code` }, res, 'tool:kb'],
  sql: (what, res) => ['Bash', what, { command: `wh-sql "${what}"` }, res, 'tool:wh-sql'],
  smap: (f, res) => ['Bash', `symbol-map ${f}`, { command: `smap ${f}` }, res, 'tool:symbol-map'],
  fmap: (f, res) => ['Bash', `flow-map ${f}`, { command: `fmap ${f}` }, res, 'tool:flow-map'],
  dt: (what, res) => ['Bash', `dt commit ${what}`, { command: `dt commit ${what}` }, res, 'tool:dt'],
  read: (f, res = 'ok') => ['Read', f, { file_path: f }, res, null],
  edit: (f, res = 'ok') => ['Edit', f, { file_path: f }, res, null],
  grep: (p, res) => ['Grep', p, { pattern: p }, res, null],
  bash: (c, res) => ['Bash', c, { command: c }, res, null],
  shot: (url, res = 'screenshot saved') => ['mcp__playwright__browser_take_screenshot', url, { url }, res, null],
  show: (what) => ['mcp__bridge__show', what, { kind: 'graph' }, null, 'mod:bridge'],
  skill: (name, res = 'loaded') => ['Skill', name, { skill: name }, res, `skill:${name}`],
  board: (what, res = 'screenshot saved') => ['Bash', `board ${what}`, { command: `board ${what}` }, res, 'tool:board'],
}

// ---- the review: commits judged before Floris reads them (tools/review-cli, boards/review) --------------------------
const LEVEL = { none: 'Nothing to see', skim: 'Skim', careful: 'Careful read', colleague: "A colleague's review", pending: 'Being judged' }
const MATCH_BEFORE = `import { normalise } from './normalise'
import type { Product } from '../catalogue/types'

export function matches(query: string, product: Product): boolean {
  const words = normalise(query).split(' ').filter(Boolean)
  const name = normalise(product.name)
  return words.every((w) => name.includes(w))
}

export function search(query: string, products: Product[]): Product[] {
  return products.filter((p) => matches(query, p)).slice(0, 50)
}
`
const MATCH_AFTER = `import { normalise } from './normalise'
import type { Product } from '../catalogue/types'

// One typo (insert, delete, swap, replace) is forgiven on a word of 4 letters or more:
// "bannana" finds banana, "tea" stays tea.
const MIN_FUZZY = 4

export function distance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)])
  for (let j = 1; j <= b.length; j++) d[0][j] = j
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost)
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1)
    }
  return d[a.length][b.length]
}

const near = (w: string, token: string) => token.includes(w) || (w.length >= MIN_FUZZY && distance(w, token) <= 1)

export function matches(query: string, product: Product): boolean {
  const words = normalise(query).split(' ').filter(Boolean)
  const tokens = normalise(product.name).split(' ')
  return words.every((w) => tokens.some((t) => near(w, t)))
}

export function search(query: string, products: Product[]): Product[] {
  const exact = products.filter((p) => normalise(p.name).includes(normalise(query)))
  const fuzzy = products.filter((p) => !exact.includes(p) && matches(query, p))
  return [...exact, ...fuzzy].slice(0, 50)
}
`
const TEST_AFTER = `import { describe, expect, it } from 'vitest'
import { distance, search } from './match'
import { fixture } from '../catalogue/fixture'

describe('typo-tolerant search', () => {
  it('forgives one typo on a long word', () => {
    expect(search('bannana', fixture).map((p) => p.name)).toContain('Banana, loose')
    expect(search('orgnaic milk', fixture).map((p) => p.name)).toContain('Organic whole milk 1 L')
  })
  it('keeps short words exact', () => {
    expect(search('tea', fixture).map((p) => p.name)).not.toContain('Garden peas 500 g')
  })
  it('ranks exact matches first', () => {
    expect(search('apple', fixture)[0].name).toBe('Apple, Gala')
  })
  it('counts a swap as one edit', () => {
    expect(distance('ilk', 'lik')).toBe(1)
  })
})
`
const CASES_AFTER = `[
  ["bannana", "Banana, loose"], ["avocadoe", "Avocado, ripe"], ["brocoli", "Broccoli 400 g"],
  ["yoghurt", "Greek yogurt 500 g"], ["spagetti", "Spaghetti 500 g"], ["humus", "Hummus 200 g"],
  ["tomatoe", "Cherry tomatoes 250 g"], ["cereals", "Cereal, oat crunch"], ["chiken", "Chicken thighs 1 kg"]
]
`
const BOARD_BEFORE = `function select(id, fly = false) {
  selected = id
  const n = N.get(id)
  if (n) fx.push({ kind: 'ripple', node: id, t0: performance.now(), color: stateTint(n) })
  if (fly && n) { cam.tx = -n.x; cam.ty = -n.y; cam.tk = Math.max(cam.tk, 1.6) }
  relayout()
  renderSides()
}
`
const BOARD_AFTER = `function select(id, fly = false) {
  selected = id
  const n = N.get(id)
  if (n) fx.push({ kind: 'ripple', node: id, t0: performance.now(), color: stateTint(n) })
  if (fly && n) { cam.tx = -n.x; cam.ty = -n.y; cam.tk = Math.max(cam.tk, 1.6) }
  renderSides()   // nodes never move on click: the card opens on the right, the map stays
}
`
const ex = (rows) => rows.map(([t, n, text, mark]) => ({ t, n: t === '-' ? null : n, o: t === '+' ? null : n, text, ...(mark ? { mark } : {}) }))
function commitsSeed(t0) {
  const iso = (ms) => new Date(t0 - ms).toISOString()
  const proof = (kind, label, ok = true, text = '', extra = {}) => ({ kind, label, run: false, ok, captured: false, text, tail: '', img: null, ...extra })
  return {
    'storefront:3f9c2e1a7b': {
      repo: 'storefront', sha: '3f9c2e1a7b', full: '3f9c2e1a7b04d9e2c51f6a8b0d3e7c9a1f2b4d6e', message: 'feat(search): forgive one typo on long words', body: '',
      at: iso(38 * MIN), session: SID.typo, level: 'careful',
      summary: 'Search forgives one typo on words of 4 letters or more ("bannana" finds bananas); exact matches still come first.',
      whyLevel: 'It changes what every customer finds: how far a typo may go is a product rule, not only code. One threshold decides it, the agent chose it alone.',
      reasons: [{ level: 'careful', why: 'A ranking rule changed (exact first, then fuzzy): customers see other products for the same query.' }],
      demanded: [{ proof: 'business_cases', what: 'Show what one typo matches on short words (tea, pea, sea).', why: 'A one-letter distance on a 3-letter word matches half the catalogue.' }],
      unproven: [{ proof: 'measure', what: 'Latency measured on the 2 000-product fixture only, not on the 40 000-product production index.', why: 'The distance is computed per token: cost grows with the catalogue.' }],
      rounds: 2,
      proofList: [
        proof('test', 'vitest src/search after the last edit: 64 passed'), proof('lint', 'eslint + tsc: clean'),
        proof('business_cases', '20 misspellings from last month\'s empty searches: 18 now find the product', true, 'bannana → Banana, loose · orgnaic milk → Organic whole milk · brocoli → Broccoli 400 g · … 2 left: "chocolat" (French spelling, 2 edits), "eggz" (3 letters + z). Short words stay exact: "tea" no longer finds peas.'),
        proof('measure', 'p95 of /search on the fixture: 41 ms → 47 ms', true, '200 queries replayed from the logs, before and after, same machine.', { run: false }),
        proof('screenshot', 'Results page for "bannana", desktop and mobile', true, '', { captured: true }),
      ],
      attention: [{
        question: 'Words of 3 letters stay exact, so "tee" finds nothing (no tea). The agent picked 4 as the threshold without asking: is that the rule you want?',
        axis: 'business_rule', file: 'src/search/match.ts', line: 6, why: 'A threshold that decides what customers see, chosen alone by the agent.', anchor: 'const MIN_FUZZY = 4',
        excerpt: { anchored: true, lines: ex([[' ', 4, '// One typo (insert, delete, swap, replace) is forgiven on a word of 4 letters or more:'], ['+', 5, '// "bannana" finds banana, "tea" stays tea.'], ['+', 6, 'const MIN_FUZZY = 4', [6, 19]]]) },
      }],
      unpinned: [], decisions: [{ choice: 'Edit distance ≤ 1, computed in memory', alternative: 'a trigram index in the database', why: 'No migration; the catalogue fits in memory.', file: 'src/search/match.ts', line: 8 }],
      proofs: 5, shots: 1, missing: [], proofPage: true, review: null, opened: false, canValidate: true, blockedBy: '', pushed: false, carries: [],
      files: [
        { path: 'src/search/match.ts', from: 'src/search/match.ts', status: 'modified', add: 24, del: 3, binary: false, before: MATCH_BEFORE, after: MATCH_AFTER, attention: [0] },
        { path: 'src/search/match.test.ts', from: 'src/search/match.test.ts', status: 'added', add: 20, del: 0, binary: false, before: '', after: TEST_AFTER, attention: [] },
      ],
    },
    'storefront:8b41d07c2e': {
      repo: 'storefront', sha: '8b41d07c2e', full: '8b41d07c2e19a3f5b7d0c2e4f6a8b1d3e5f7a9c0', message: 'test(search): last month\'s misspellings as cases', body: '',
      at: iso(36 * MIN), session: SID.typo, level: 'skim',
      summary: 'Adds the misspellings customers typed last month (searches with no result) as test cases.',
      whyLevel: 'Test data only, no production code.', reasons: [], demanded: [], unproven: [], rounds: 1,
      proofList: [proof('test', 'vitest src/search: 73 passed'), proof('lint', 'eslint + tsc: clean')],
      attention: [], unpinned: [], decisions: [], proofs: 2, shots: 0, missing: [], proofPage: true, review: null, opened: false,
      canValidate: false, blockedBy: '3f9c2e1a7b', pushed: false, carries: [],
      files: [{ path: 'src/search/cases.json', from: 'src/search/cases.json', status: 'added', add: 5, del: 0, binary: false, before: '', after: CASES_AFTER, attention: [] }],
    },
  }
}
const JARVIS_COMMIT = (t) => ({
  repo: 'jarvis', sha: 'c7e2a90d14', full: 'c7e2a90d14b8f3e6a2c5d7f9b1e3a5c7d9f0b2e4', message: 'fix(cerveau): a click opens the card, the map stays still', body: '',
  at: new Date(t).toISOString(), session: SID.zoom, level: 'skim',
  summary: 'Selecting a node no longer re-lays the graph out: the card opens on the right, every node keeps its place.',
  whyLevel: 'One line removed in the brain page, covered by the graph tests.', reasons: [], demanded: [], unproven: [], rounds: 1,
  proofList: [
    { kind: 'test', label: 'node --test boards/cerveau/tests: 31 passed', run: false, ok: true, captured: false, text: '', tail: '', img: null },
    { kind: 'screenshot', label: 'Positions of all nodes before and after 20 clicks: identical', run: false, ok: true, captured: true, text: '', tail: '', img: null },
  ],
  attention: [], unpinned: [], decisions: [], proofs: 2, shots: 1, missing: [], proofPage: true, review: null, opened: false, canValidate: true, blockedBy: '', pushed: false, carries: [],
  files: [{ path: 'boards/cerveau/board.js', from: 'boards/cerveau/board.js', status: 'modified', add: 1, del: 2, binary: false, before: BOARD_BEFORE, after: BOARD_AFTER, attention: [] }],
})
const CONFIDENCE = [
  ['jarvis', 'none', 46, 100, 0, 3, 0, '', 'push auto (nothing to see)'], ['jarvis', 'skim', 38, 95, 0, 2, 1, '', ''], ['jarvis', 'careful', 9, 89, 1, 0, 0, '2026-10-12', ''],
  ['storefront', 'none', 31, 97, 0, 1, 0, '', ''], ['storefront', 'skim', 27, 93, 1, 1, 2, '2026-10-21', ''], ['storefront', 'careful', 14, 86, 0, 2, 1, '', ''],
  ['storefront', 'colleague', 6, 100, 0, 0, 1, '', ''], ['flashcards', 'none', 22, 100, 0, 0, 0, '', ''], ['flashcards', 'skim', 18, 94, 0, 1, 0, '', ''],
  ['writing-desk', 'skim', 11, 91, 0, 1, 0, '', ''], ['garden', 'none', 7, 100, 0, 0, 0, '', ''],
].map(([repo, level, n, agree, missed, cautious, pending, lastMiss, proposal]) => ({ id: `${repo}|${level}`, repo, level, label: LEVEL[level], n, agree, missed, cautious, pending, lastMiss, proposal }))
const LESSONS = (t0) => [
  { id: 'l3k9a1fq2b7c', scope: 'storefront', text: 'A change to how prices, taxes or totals are rounded is a careful read, even when the diff is one line: a cent off on every basket is the costliest bug of the shop.',
    examples: ['storefront 1d4e7a2c90 (rounding of the delivery fee)'], base: { missed: 1, cautious: 2, n: 6 }, with: { missed: 0, cautious: 2, n: 6 },
    approvedAt: new Date(t0 - 9 * 24 * H).toISOString(), status: 'active', effect: 'misses 1→0 · too cautious 2→2 (of 6)' },
  { id: 'l7q2m8x4c1d9', scope: 'global', text: 'A commit that only moves or renames files, with no change of content, is nothing to see, whatever the number of files.',
    examples: ['jarvis 5a7c9e1b3d (boards moved to archive/)', 'flashcards 2e4f6a8c0b (decks renamed)'], base: { missed: 0, cautious: 3, n: 9 }, with: { missed: 0, cautious: 1, n: 9 },
    approvedAt: null, status: 'proposed', effect: 'misses 0→0 · too cautious 3→1 (of 9)' },
]

// ---- the world ---------------------------------------------------------------------------------------------------
export function createWorld(t0 = Date.now()) {
  const W = { seq: 9100, events: [], calls: [], messages: [], uses: [], agents: new Map(), closed: [], dirty: new Set(['*']), toasts: [] }
  const ago = (min) => t0 - min * MIN
  const ev = (type, node, label, at = Date.now()) => { W.events.push({ at, seq: ++W.seq, type, node, label }); W.events = W.events.slice(-24); W.dirty.add('brain') }
  const touch = (a) => { a.seq++; W.dirty.add('brain'); W.dirty.add(`bridge:${a.sid}`); W.dirty.add(`thread:${a.sid}`); W.dirty.add(`sujet:${a.subject}`) }

  // An agent: its card (brain node), its live view (bridge: turns, pending), its future (script: [delay s, step])
  function agent(o) {
    const a = { kind: 'interactive', note: '', live: null, asks: null, pending: null, seq: 1, turns: [], script: [], at: null, account: 'team', ...o }
    W.agents.set(a.sid, a)
    return a
  }
  // a finished or running assistant turn from a list of steps already done
  const blocksOf = (steps, start, done = true) =>
    steps.map((s, i) => {
      if (typeof s === 'string') return { type: 'text', text: s, done: true, key: `0:${i}`, uuid: `u${i}` }
      const [name, summary, input, result] = s
      return { type: 'tool', id: `toolu_${Math.round(start / 1000)}_${i}`, name, summary, input, result, done: done || i < steps.length - 1 }
    })
  const say = (a, text, steps, startMin, doneMin = null) => {
    const start = ago(startMin)
    a.turns.push({ role: 'user', text, at: start, uuid: `${a.sid}-u${a.turns.length}` })
    const t = { role: 'assistant', at: start + 2000, done: doneMin != null, blocks: blocksOf(steps, start, doneMin != null) }
    if (doneMin != null) t.ms = (startMin - doneMin) * MIN
    a.turns.push(t)
    return t
  }

  // ---- northwind/checkout ----
  const tax = agent({ sid: SID.tax, label: 'checkout-tax', subject: 'northwind/checkout', state: 'running', since: ago(14),
    note: 'Rounding is off by one cent on baskets with mixed VAT rates; the fix is in, tests running.',
    live: { now: { tool: 'Bash', what: 'npm test -- basket-tax' }, gist: 'Rounding is off by one cent on mixed VAT baskets.' } })
  say(tax, 'Customers in two markets see totals off by one cent. Find why and fix it, with a test.', [
    'I reproduce it first with a basket mixing 5.5 % and 20 % items.',
    T.kb('basket total rounding', 'pg:shop/baskets — totals are computed in src/basket/tax.ts, rounded to the cent'),
    T.smap('src/basket/tax.ts', '12 symbols · roundTotal(), vatOf(), lineTotal()'),
    T.bash('npm test -- basket-tax', '1 failed, 41 passed: expected 23.17, got 23.16'),
    'The total rounds the VAT once on the whole basket; each line must be rounded first, as on the invoice.',
    T.edit('src/basket/tax.ts'),
  ], 14)
  tax.script = [
    [2, ['tool', T.bash('npm test -- basket-tax', '42 passed')]],
    [7, ['text', 'Green: the two reported baskets now match their invoices to the cent.']],
    [4, ['tool', T.sql('share of last week\'s baskets with mixed VAT rates', '18 % of 41 200 baskets')]],
    [5, ['message', SID.flag, 'Fix green on my branch: rebase on it before the flag work.']],
    [4, ['tool', T.kbNote('pg:shop/baskets.vat', 'noted: VAT is rounded per line, then summed (invoice rule)')]],
    [5, ['done', 'Fixed: VAT is rounded per line, then summed, as on the invoice.\n\n- `src/basket/tax.ts`: round each line, then add\n- Regression test with the two reported baskets, anonymised\n- 18 % of last week\'s baskets mix VAT rates: all were exposed\n\n```jarvis-card\n{"kind":"delivery","verdict":"**Fixed**: totals match the invoices to the cent.","items":[{"state":"ok","text":"Bug reproduced: 1 cent off on mixed VAT","proof":"test red"},{"state":"ok","text":"Round per line, then sum","proof":"42 tests green"},{"state":"ok","text":"Exposure measured","proof":"18 % of baskets"},{"state":"wait","text":"Rollout to the markets","proof":"NW-212"}],"commits":[{"repo":"storefront","sha":"4e1a9c2","title":"fix(basket): round VAT per line","state":"local"}]}\n```\n\n✅ Commit ready; NW-212 takes the rollout.', 'done']],
  ]

  const CARD = {
    kind: 'graph', header: 'Rollout', question: 'How do we ship the rounding fix?',
    options: [
      { label: 'Flag first, one market', recommended: true, pros: ['Undo in one click', 'Real baskets before the rest'], cons: ['Two days slower'], then: 'Open the other markets on Monday' },
      { label: 'All markets at once', pros: ['Done today'], cons: ['A bad cent hits every basket', 'Rollback is a deploy'], then: 'Watch the refund rate for 48 h' },
    ],
  }
  const flag = agent({ sid: SID.flag, label: 'NW-212', subject: 'northwind/checkout', state: 'waiting', since: ago(6),
    note: 'Ship the rounding fix behind a flag, or to every market at once?', asks: 'question',
    live: { now: { tool: 'mcp__bridge__show', what: 'Rollout of the rounding fix: flag first (recommended), or all markets' }, gist: 'The fix is ready and proven on staging.' },
    pending: { kind: 'card', id: 'card-1', at: ago(6), spec: CARD } })
  say(flag, 'Take NW-212: the rounding fix rollout.', [
    T.tk('NW-212', 'NW-212 Rounding fix rollout · Ready · agent-ready'),
    T.dt('4e1a9c2', 'storefront 4e1a9c2: on staging, not released'),
    T.bash('npm run e2e -- checkout --env staging', '12 passed'),
    T.show('Rollout of the rounding fix: flag first (recommended), or all markets'),
    'The fix is ready and proven on staging: 42 tests green, the two reported baskets now match their invoices to the cent.\n\n- Rounding per line, then sum (`src/basket/tax.ts`)\n- Regression test with the two real baskets, anonymised\n\n```jarvis-card\n{"kind":"delivery","verdict":"**Ready**: the two reported baskets match their invoices to the cent.","items":[{"state":"ok","text":"Bug reproduced: 1 cent off on mixed VAT","proof":"test red"},{"state":"ok","text":"Round per line, then sum","proof":"42 tests green"},{"state":"ok","text":"Staging baskets match invoices","proof":"2/2"},{"state":"wait","text":"Rollout to the markets","proof":"your call"}],"commits":[{"repo":"storefront","sha":"4e1a9c2","title":"fix(basket): round VAT per line","state":"local"}]}\n```\n\n❓ One choice left: how to roll it out.',
  ], 11, 6)

  // ---- northwind/search: two commits judged, waiting for the review ----
  const typo = agent({ sid: SID.typo, label: 'search-typo', subject: 'northwind/search', state: 'review', since: ago(35), note: '2 commits to review',
    live: { now: null, gist: 'Search forgives one typo on long words; exact matches still come first.' } })
  say(typo, 'Customers search "bannana" and find nothing. Make the search forgive typos, without drowning exact matches.', [
    T.sql('searches with no result last month, top 200', '200 rows · 61 % are one typo away from a product'),
    T.read('src/search/match.ts'),
    T.edit('src/search/match.ts'), T.edit('src/search/match.test.ts'),
    T.bash('npx vitest run src/search', '64 passed'),
    T.bash('node scripts/replay-search.mjs --p95', 'p95 41 ms → 47 ms'),
    'Search forgives one typo on words of 4 letters or more; exact matches still come first.\n\n- 18 of last month\'s 20 most frequent empty searches now find their product\n- Short words stay exact: "tea" no longer finds peas\n- p95 41 → 47 ms on the fixture\n\n👉 Two commits wait in the review: the judge asks you one question.',
  ], 35, 31)

  // ---- northwind/incidents ----
  const incident = agent({ sid: SID.incident, label: 'incident-0412', subject: 'northwind/incidents', state: 'done', since: ago(22), stepClosed: true,
    note: 'Root cause found: the retry queue sent each webhook twice after the 14:02 deploy. ✅ Fix committed, test red then green.',
    live: { now: null, gist: 'Root cause found: the retry queue sent each webhook twice after the 14:02 deploy.' } })
  say(incident, 'Alert: duplicate order webhooks since 14:00. Find the cause.', [
    T.dt('main', 'storefront 9c1e4b7 deployed 14:02'),
    T.fmap('services/webhooks', 'enqueue → send → ack (ack after send)'),
    T.grep('ackAfterSend', '2 files'),
    T.edit('services/webhooks/worker.ts'), T.bash('npm test -- webhooks', '1 failed, then 27 passed'),
    T.kbNote('svc:webhooks.idempotency'),
    'Root cause found: the retry queue sent each webhook twice after the 14:02 deploy.\n\n- The new worker acked after the send, not before: a slow partner timed out, the job ran again\n- Fix: idempotency key per order event, checked before sending\n- Test red then green; 312 duplicates since 14:02, all on one partner\n\n✅ Commit ready for review.',
  ], 41, 22)

  // ---- northwind/i18n ----
  const i18n = agent({ sid: SID.i18n, label: 'copy-de', subject: 'northwind/i18n', state: 'running', since: ago(4),
    note: 'Translating the 38 new checkout keys into German, Spanish and Italian.',
    live: { now: { tool: 'Edit', what: 'locales/checkout.de.json' }, gist: 'Terminology taken from the existing checkout keys.' } })
  say(i18n, 'Translate the 38 new checkout keys into every store language.', [
    T.skill('translations'), T.read('locales/checkout.en.json', '38 new keys'), 'Terminology taken from the existing checkout keys: "basket", never "cart".',
    T.edit('locales/checkout.de.json'),
  ], 4)
  i18n.script = [
    [9, ['tool', T.edit('locales/checkout.es.json')]],
    [11, ['tool', T.edit('locales/checkout.it.json')]],
    [8, ['tool', T.bash('npm run i18n:check', '38 keys × 6 languages · 0 missing · 0 placeholder mismatch')]],
    [6, ['done', '38 new checkout keys in German, Spanish and Italian.\n\n- Terminology from the existing checkout keys ("Warenkorb", "cesta", "carrello")\n- `npm run i18n:check`: 0 missing, placeholders intact\n\n✅ Nothing waits on you.', 'done']],
  ]

  // ---- studio ----
  const DECKS = ['animals', 'colours', 'fruit', 'weather', 'body', 'family', 'numbers', 'shapes']
  const audio = agent({ sid: SID.audio, label: 'flashcards-audio', subject: 'studio/flashcards', state: 'running', since: ago(9),
    note: 'Recording prompts for each card, one voice per deck.',
    live: { now: { tool: 'mcp__playwright__browser_take_screenshot', what: 'localhost:5173/deck/animals' }, gist: 'Audio plays on tap, works offline.' } })
  say(audio, 'Each flashcard needs its word spoken on tap, offline too.', [
    T.tk('flashcards-audio'), T.read('src/deck/Card.tsx'), T.edit('src/audio/play.ts'), 'Audio plays on tap, works offline: the clips are cached by the service worker.',
    T.shot('localhost:5173/deck/animals'),
  ], 9)
  let deck = 0
  const audioLoop = () => {
    const d = DECKS[++deck % DECKS.length]
    return [
      [10, ['tool', T.bash(`npm run voice -- --deck ${d}`, `${12 + (deck % 5)} clips recorded`)]],
      [9, ['tool', T.edit(`decks/${d}.json`)]],
      [8, ['tool', T.shot(`localhost:5173/deck/${d}`)]],
      [6, ['text', `Deck "${d}" speaks: every card plays its word on tap, offline too.`]],
      [4, ['loop', audioLoop]],
    ]
  }
  audio.script = audioLoop()
  const essay = agent({ sid: SID.essay, label: 'essay-feedback', subject: 'studio/writing-desk', state: 'done', since: ago(48),
    note: 'Feedback cards are live: one strength, one question, one next step per draft. ✅',
    live: { now: null, gist: 'Feedback cards are live: one strength, one question, one next step per draft.' } })
  say(essay, 'Give each draft three feedback cards: one strength, one question, one next step.', [
    T.read('src/feedback/prompt.md'), T.edit('src/feedback/cards.tsx'), T.shot('localhost:3000/draft/12'),
    'Feedback cards are live: one strength, one question, one next step per draft.\n\n✅ Nothing waits on you.',
  ], 70, 48)

  // ---- jarvis ----
  const zoom = agent({ sid: SID.zoom, label: 'cerveau-zoom', subject: 'jarvis', state: 'running', since: ago(18),
    note: 'The selected agent now opens in the right panel without moving the graph.',
    live: { now: { tool: 'Read', what: 'boards/cerveau/board.js' }, gist: 'Nodes never move on click.' } })
  say(zoom, 'Clicking an agent should open its card on the right without moving the graph.', [
    T.smap('boards/cerveau/board.js', '172 symbols · select(), relayout(), renderSides()'), T.read('boards/cerveau/board.js'),
    'select() calls relayout(): every click recomputes the targets, so the nodes glide. The card does not need it.',
  ], 18)
  zoom.script = [
    [6, ['tool', T.edit('boards/cerveau/board.js')]],
    [9, ['tool', T.bash('node --test boards/cerveau/tests/*.test.mjs', '31 passed')]],
    [8, ['tool', T.board('screenshot jarvis/cerveau --clicks 20', 'positions identical before and after 20 clicks')]],
    [7, ['done', 'Nodes never move on click: the card opens on the right, the map stays still.\n\n- `select()` no longer re-lays the graph out\n- 31 tests green; 20 clicks, every node at the same pixel\n\n👉 One commit in the review.', 'review', () => addCommit(JARVIS_COMMIT(Date.now()))]],
  ]
  const perm = agent({ sid: SID.perm, label: 'mods-naming', subject: 'jarvis', state: 'waiting', since: ago(3), asks: 'permission',
    note: 'Allow `git mv boards/cockpit boards/archive/cockpit`?',
    pending: { kind: 'permission', id: 'perm-1', tool: 'Bash', title: 'Allow Bash?', summary: 'git mv boards/cockpit boards/archive/cockpit' } })
  say(perm, 'The old cockpit board is replaced by the brain: archive it, keep its history.', [
    T.grep('boards/cockpit', '3 references, all in reports/'), T.read('boards/cockpit/README.md'),
    'Nothing imports it any more: I move it under boards/archive/ with git mv, so its history follows.\n\n❓ The move needs your permission.',
  ], 5, 3)

  // ---- floris ----
  const garden = agent({ sid: SID.garden, label: 'garden-plan', subject: 'floris/garden', state: 'done', since: ago(95),
    note: 'Sowing calendar ready for the four plots, frost dates included. ✅',
    live: { now: null, gist: 'Sowing calendar ready for the four plots, frost dates included.' } })
  say(garden, 'Plan the sowing for the four plots, frost dates included.', [
    T.read('plots.md'), T.bash('node calendar.mjs --frost 2026', 'last frost Apr 14 · first frost Nov 2'),
    'Sowing calendar ready for the four plots, frost dates included.\n\n✅ Nothing waits on you.',
  ], 110, 95)

  // the radar's worker (a system agent, launched by the service)
  let threads = 14
  const radarWorker = { sid: SID.radar, since: ago(2), note: `Sorting ${threads} Slack threads`, state: 'running' }

  // ---- tickets of the piles ----
  const PILES = {
    'northwind/checkout': {
      ready: [['NW-219', 'Refund email copy', 'Repo: storefront. Entry: `emails/refund.mjml`.\n\nThe refund email says when the money lands, per payment method.\n\nDone: snapshot test + capture of the email in three languages.']],
      refine: [['NW-221', 'Saved baskets', 'Customers want to keep a basket for next week.', ['entry point', 'done criterion']],
        ['NW-224', 'Express checkout for repeat buyers', 'One tap for the last basket, same address and card.', ['repo']]],
      blocked: [['NW-225', 'Open the Italian market', 'Waits for the rounding fix to be live everywhere.', [], ['NW-212']]],
      running: [['NW-212', 'Rounding fix rollout', 'Totals off by one cent on mixed VAT baskets.', [], [], SID.flag]],
    },
    'northwind/search': {
      ready: [['NW-230', 'Search suggestions as you type', 'Repo: storefront. Entry: `src/search/suggest.ts`.\n\nShow 5 products after 2 letters, typo-tolerant like the search.\n\nDone: e2e test on the header search + p95 under 60 ms.']],
      refine: [['search-synonyms', 'Synonyms per market', '"Courgette" and "zucchini" should find the same product.', ['done criterion']]],
      blocked: [], running: [],
    },
    'studio/flashcards': {
      ready: [['streaks', 'Daily streaks', 'Repo: flashcards. Entry: `src/progress/streak.ts`.\n\nA flame per day a child plays 5 cards; it never shames a missed day.\n\nDone: unit tests + capture of the home screen.']],
      refine: [['cards-print', 'Printable decks', 'Parents want to print a deck as cards.', ['entry point']]],
      blocked: [], running: [],
    },
  }
  const pileItem = ([id, title, description, missing = [], blockers = [], ag = null], state, subject) => ({ id, title, url: `https://example.com/tickets/${id}`, state, who: null,
    repo: subject.startsWith('studio') ? 'flashcards' : 'storefront', size: null, risk: false, agent: ag ? { sid: ag, status: 'idle' } : null, blockers, description, summary: description.split('\n')[0], missing })
  const launched = new Set()

  // ---- the review queue ----
  const commits = commitsSeed(t0)
  const reviewState = new Map(Object.keys(commits).map((k) => [k, 'à revoir']))
  function addCommit(c) {
    const k = `${c.repo}:${c.sha}`
    commits[k] = c; reviewState.set(k, 'à revoir'); W.dirty.add('queue'); W.dirty.add('brain')
  }
  const toReview = (sid) => [...reviewState].filter(([k, s]) => s === 'à revoir' && commits[k].session === sid).length

  // ---- scripts: one step at a time -----------------------------------------------------------------------------
  function call(a, node) {
    if (!node) return
    const id = `call-${W.seq}-${Math.random().toString(36).slice(2, 7)}`, at = Date.now()
    W.calls.push({ id, at, back: null, err: false, from: `agent:${a.sid}`, to: node })
    W.calls = W.calls.slice(-16)
    W.uses = W.uses.filter((u) => !(u.sid === a.sid && u.node === node)).concat({ sid: a.sid, node, at })
    W.later.push([at + 1100, () => { const c = W.calls.find((x) => x.id === id); if (c) { c.back = Date.now(); W.dirty.add('brain') } }])
  }
  const turnOf = (a) => a.turns.at(-1)
  function step(a, s) {
    noteHook(a, s)
    const [kind, ...rest] = s
    const t = turnOf(a)
    if (kind === 'tool') {
      const [name, summary, input, result, node] = rest[0]
      const id = `toolu_${Date.now()}_${t.blocks.length}`
      t.blocks.push({ type: 'tool', id, name, summary, input, result: null, done: false })
      a.live = { ...(a.live ?? {}), now: { tool: name, what: summary } }
      call(a, node)
      W.later.push([Date.now() + 2200, () => { const b = t.blocks.find((x) => x.id === id); if (b && !b.done) { b.done = true; b.result = result; touch(a) } }])
    } else if (kind === 'text') stream(a, t, rest[0])
    else if (kind === 'message') {
      W.messages.push({ id: `m-${W.seq}-${W.messages.length}`, at: Date.now(), from: `agent:${a.sid}`, to: `agent:${rest[0]}`, text: rest[1] })
      W.messages = W.messages.slice(-8)
    } else if (kind === 'done') {
      const [text, state, after] = rest
      for (const b of t.blocks) if (b.type === 'tool') { b.done = true; b.result ??= 'ok' }
      t.blocks.push({ type: 'text', text, done: true, key: `f:${t.blocks.length}`, uuid: `${a.sid}-f${t.blocks.length}` })
      t.done = true; t.ms = Date.now() - t.at
      const head = text.split('\n')[0]
      a.state = state; a.since = Date.now(); a.live = { now: null, gist: head }
      const tail = text.split('\n').filter((l) => /^(✅|👉|❓)/u.test(l)).at(-1)
      a.note = tail ? `${head} ${tail}` : head
      after?.()
      if (state === 'review') a.note = `${toReview(a.sid)} commit${toReview(a.sid) > 1 ? 's' : ''} to review`
      ev('agents.finished', `agent:${a.sid}`, 'agents.finished')
    } else if (kind === 'ask') {
      a.state = 'waiting'; a.pending = rest[0]; a.asks = rest[0].kind === 'permission' ? 'permission' : 'question'; a.note = rest[1]; a.since = Date.now()
      ev('agents.status.changed', `agent:${a.sid}`, `${a.label} busy → waiting`)
    } else if (kind === 'loop') a.script.push(...rest[0]())
    touch(a)
  }
  // a sentence written word by word, like a streamed text block
  function stream(a, t, text) {
    const b = { type: 'text', text: '', done: false, key: `s:${t.blocks.length}`, uuid: `${a.sid}-s${t.blocks.length}` }
    t.blocks.push(b)
    a.live = { ...(a.live ?? {}), now: { write: true } }
    const words = text.split(' ')
    words.forEach((w, i) => W.later.push([Date.now() + 120 * (i + 1), () => {
      b.text = words.slice(0, i + 1).join(' '); if (i === words.length - 1) { b.done = true; a.live = { ...a.live, gist: text, now: null } }
      touch(a)
    }]))
  }
  W.later = []

  // a new turn: what Floris (or the visitor) said, then the agent's script
  function resume(a, text, script, state = 'running') {
    a.pending = null; a.asks = null; a.state = state; a.since = Date.now()
    a.turns.push({ role: 'user', text, at: Date.now(), uuid: `${a.sid}-u${a.turns.length}` })
    a.turns.push({ role: 'assistant', at: Date.now() + 800, done: false, blocks: [] })
    a.live = { now: null, gist: a.live?.gist ?? '' }
    a.script = script.slice(); a.nextAt = Date.now() + 1500
    ev('agents.status.changed', `agent:${a.sid}`, `${a.label} waiting → busy`)
    touch(a)
  }

  // ---- the trigger: CI red on main → an agent in northwind/incidents (rule ci-red) ----
  let ciFired = false, ciCalls = 7, ktloInbox = true
  function fireCi() {
    ciFired = true; ciCalls++
    ev('radar.item.raised', 'rule:northwind/ci-red', 'ci-red fired')
    const a = agent({ sid: SID.ci, label: 'ci-storefront-841', subject: 'northwind/incidents', state: 'running', since: Date.now(), launchedBy: 'rule:northwind/ci-red',
      note: 'CI red on main: two snapshot tests broken by the date library bump.', live: { now: null, gist: '' } })
    a.turns.push({ role: 'user', text: 'CI is red on storefront main (run 841): two snapshot tests fail since the date library major bump. Fix it or tell me why not.', at: Date.now(), uuid: `${a.sid}-u0` })
    a.turns.push({ role: 'assistant', at: Date.now() + 800, done: false, blocks: [] })
    a.script = [
      [1, ['text', 'I read the failing run first, then the changelog of the major bump.']],
      [4, ['tool', T.bash('gh run view 841 --log-failed', '2 snapshots differ: "Oct 29" became "29 Oct"')]],
      [7, ['tool', T.kb('date format storefront', 'ui:dates — receipts and emails use the store locale, never the browser')]],
      [6, ['tool', T.edit('src/format/date.ts')]],
      [8, ['tool', T.bash('npm test', '412 passed')]],
      [5, ['done', 'CI green again: the bump changed the default locale of the date library, the store now passes its own.\n\n- `src/format/date.ts`: locale from the store, as the receipts already do\n- 412 tests green, snapshots unchanged\n\n👉 One commit in the review; the dependency bump can merge after it.', 'review', () => { addCommit(CI_COMMIT(Date.now())); ktloInbox = false }]],
    ]
    a.nextAt = Date.now() + 1200
    ev('agents.started', `agent:${a.sid}`, 'agents.started')
    W.toasts.push(['A trigger fired: CI red on main → an agent was launched in northwind/incidents.', 'warning'])
  }
  const CI_COMMIT = (t) => ({
    repo: 'storefront', sha: 'e5d3b1a907', full: 'e5d3b1a9077c5e3a1f9d7b5c3e1a9f7d5b3c1e9a', message: 'fix(format): dates follow the store locale', body: '', at: new Date(t).toISOString(),
    session: SID.ci, level: 'skim', summary: 'Dates are formatted with the store locale instead of the library default, which the major bump changed.',
    whyLevel: 'One function, the same rule the receipts already follow; snapshots prove the output did not move.', reasons: [], demanded: [], unproven: [], rounds: 1,
    proofList: [{ kind: 'test', label: 'npm test: 412 passed', run: false, ok: true, captured: false, text: '', tail: '', img: null }, { kind: 'lint', label: 'eslint + tsc: clean', run: false, ok: true, captured: false, text: '', tail: '', img: null }],
    attention: [], unpinned: [], decisions: [], proofs: 2, shots: 0, missing: [], proofPage: true, review: null, opened: false, canValidate: true, blockedBy: '', pushed: false, carries: [],
    files: [{ path: 'src/format/date.ts', from: 'src/format/date.ts', status: 'modified', add: 2, del: 1, binary: false,
      before: "import { format } from 'date-lib'\n\nexport const day = (d: Date) => format(d, 'd MMM')\n",
      after: "import { format } from 'date-lib'\nimport { store } from '../store'\n\nexport const day = (d: Date) => format(d, 'd MMM', { locale: store.locale })\n", attention: [] }],
  })

  // ---- tick -------------------------------------------------------------------------------------------------------
  for (const a of W.agents.values()) a.nextAt = Date.now() + (a.script[0]?.[0] ?? 0) * S
  let radarAt = Date.now() + 20 * S, burnBase = Date.now()
  function tick(now = Date.now()) {
    const due = W.later.filter(([at]) => at <= now)
    W.later = W.later.filter(([at]) => at > now)
    for (const [, f] of due) f()
    for (const a of W.agents.values()) {
      if (a.state !== 'running' || !a.script.length || now < a.nextAt) continue
      const [, s] = a.script.shift()
      step(a, s)
      a.nextAt = now + (a.script[0]?.[0] ?? 0) * S
    }
    if (!ciFired && now - t0 > 70 * S) fireCi()
    if (now > radarAt) { threads = 6 + ((threads * 7) % 13); radarWorker.note = `Sorting ${threads} Slack threads`; radarWorker.since = now; radarAt = now + 35 * S; ev('agents.started', `agent:${SID.radar}`, 'radar worker') }
    if (now - burnBase > 30 * S) { burnBase = now; W.dirty.add('burn') }
    const dirty = W.dirty
    W.dirty = new Set()
    return dirty
  }

  // ---- sources ------------------------------------------------------------------------------------------------------
  const live = () => [...W.agents.values()].filter((a) => !a.gone)
  function brain(now = Date.now()) {
    const nodes = [], links = []
    const node = (n) => { nodes.push(n); return n }
    const link = (s, t, kind = 'tree', extra = {}) => links.push({ s, t, kind, ...extra })
    node({ id: 'core', kind: 'core', label: 'jarvisd', note: 'The daemon above the agents: state, commands, triggers.', modules: MODULES.map(([label, does]) => ({ label, does })) })
    for (const s of SPACES) { node({ id: `space:${s}`, kind: 'space', label: s, space: s }); link('core', `space:${s}`) }
    const subjState = {}
    for (const [key, label, heat, note] of SUBJECTS) {
      const space = key.includes('/') ? key.split('/')[0] : key
      node({ id: `subject:${key}`, kind: 'subject', label, space, state: 'idle', changed: t0 - heat * 3 * H, note, heat,
        board: { id: `jarvis/sujet?subject=${encodeURIComponent(key)}`, url: `../sujet/index.html?subject=${encodeURIComponent(key)}`, title: 'Subject' },
        ...(key === 'northwind/checkout' ? { brief: { pistes: [flag.state === 'waiting' ? 'Decide the rollout of the rounding fix (NW-212 asks).' : 'Watch the refund rate on the first market (NW-212).', 'Launch NW-219 refund email copy.', 'Refine NW-221 saved baskets: entry point missing.'], stale: false, changes: [], since: t0 - 5 * H, rewrittenAt: null } } : {}) })
      link(`space:${space}`, `subject:${key}`)
    }
    node({ id: 'rule:northwind/ci-red', kind: 'rule', label: 'ci-red', space: 'northwind', note: 'radar.item.raised → launch {"source":"ci"}', counted: true, calls: { total: ciCalls, last: ciFired ? now : t0 - 2 * H, d30: ciCalls } })
    link('space:northwind', 'rule:northwind/ci-red')
    node({ id: 'rule:studio/review-ready', kind: 'rule', label: 'review-ready', space: 'studio', note: 'pr.opened → launch {"skill":"retro"}', counted: true, calls: { total: 3, last: t0 - 20 * H, d30: 3 } })
    link('space:studio', 'rule:studio/review-ready')

    node({ kind: 'organ', id: 'organ:memoire', label: 'memory', note: `${312 + W.notes.length} notes · 41 facts · 58 schemas`, path: 'knowledge', state: 'idle', updated: W.notes.at(-1)?.at ?? t0 - 40 * MIN, today: 6 + W.notes.length,
      recent: [...W.notes.map((n) => n.row).reverse(),
        { kind: 'note', key: 'pg:shop/orders.status', text: 'An order goes PAID → PICKING → SHIPPED; CANCELLED only before PICKING.', source: 'code:storefront/orders/status.ts', date: '2026-10-28' },
        { kind: 'fait', key: 'pg:shop/baskets', text: 'Share of baskets with mixed VAT rates last week → 18 %.', source: 'query', date: '2026-10-28' }].slice(0, 4) })
    node({ kind: 'organ', id: 'organ:radar', label: 'radar', note: 'Serves the deck panel, sorts Slack and meetings with Haiku.',
      services: [{ id: 'radar', label: 'radar', how: 'Hammerspoon', does: 'Serves the deck panel, sorts Slack and meetings with Haiku.', state: 'running', up: true, since: t0 - 6 * H, every: null, lastRun: null, pid: 101 }], state: 'running', items: [] })
    node({ kind: 'organ', id: 'organ:hush', label: 'hush', note: 'Mic and calls: mute, dictation, transcript, meeting register.',
      services: [
        { id: 'hush', label: 'hush', how: 'launchd', does: 'Listens to calls: transcript, dictation.', state: 'idle', up: true, since: t0 - 6 * H, every: null, lastRun: null, pid: 102 },
        { id: 'meeting', label: 'meeting', how: 'Hammerspoon', does: 'Keeps the live register of calls, with Haiku.', state: 'idle', up: true, since: t0 - 6 * H, every: null, lastRun: null, pid: 103 },
      ], state: 'idle', lastDictation: t0 - 25 * MIN,
      dictations: [{ at: t0 - 25 * MIN, app: 'Brain', text: 'Ship it behind the flag first, then open the next market on Monday.' }] })
    node({ kind: 'organ', id: 'organ:ktlo', label: 'ktlo', note: 'Recurring upkeep: one pass every 15 min, one agent per task due.',
      services: [{ id: 'ktlo', label: 'ktlo', how: 'launchd', does: 'Recurring upkeep: one pass every 15 min, one agent per task due.', state: 'idle', up: true, since: null, every: 900, lastRun: t0 - 7 * MIN, pid: null }],
      state: ktloInbox ? 'waiting' : 'idle', every: 900, lastRun: t0 - 7 * MIN,
      inbox: ktloInbox ? [{ title: 'Red dependency bumps', detail: 'storefront#841: the date library major bump breaks two snapshot tests.', url: 'https://example.com/storefront/pull/841', task: 'deps-red', kind: 'agent' }] : [], waiting: ktloInbox ? 1 : 0 })
    node({ kind: 'organ', id: 'organ:acces', label: 'access', note: 'Access to staging and prod (VPN, cloud CLI, SSO): redo when they drop.', state: 'idle' })
    const pendingReview = [...reviewState.values()].filter((s) => s === 'à revoir').length
    node({ id: 'board:review', kind: 'board', label: 'review', note: 'Judges every agent commit; you validate, it pushes.', board: { id: 'jarvis/review', url: '../review/index.html', title: 'Commit review' }, state: pendingReview ? 'review' : 'idle', count: pendingReview })
    for (const o of ['organ:memoire', 'organ:radar', 'organ:hush', 'organ:ktlo', 'board:review', 'organ:acces']) link('core', o)

    for (const [l, tagline] of MODS) { node({ id: `mod:${l}`, kind: 'mod', label: l, space: 'jarvis', tagline, note: tagline, path: `claude/mods/${l}`, counted: true, calls: { total: 40, last: t0 - H, d30: 30 } }); link('space:jarvis', `mod:${l}`) }
    for (const [l, tagline] of SKILLS) { node({ id: `skill:${l}`, kind: 'skill', label: l, space: 'jarvis', tagline, note: tagline, path: `claude/skills/${l}`, counted: true, calls: { total: 9, last: t0 - 3 * H, d30: 6 } }); link('space:jarvis', `skill:${l}`) }
    for (const [l, tagline] of TOOLS) { node({ id: `tool:${l}`, kind: 'tool', label: l, space: 'jarvis', tagline, path: `tools/${l}`, counted: true, calls: { total: 120, last: t0 - 2 * H, d30: 80 } }); link('space:jarvis', `tool:${l}`) }
    for (const t of ['tool:kb', 'tool:wh-sql']) link(t, 'organ:memoire', 'wire')

    // tickets of the piles, drawn as the agents they will be
    for (const [subject, p] of Object.entries(PILES)) {
      const space = subject.split('/')[0]
      for (const [kind, state] of [['ready', 'launch'], ['refine', 'refine'], ['blocked', 'blocked']])
        for (const [id, title] of p[kind]) {
          if (launched.has(id)) continue
          node({ id: `ticket:${id}`, kind: 'ticket', label: id, session: title, space, parent: `subject:${subject}`, state, note: title })
          link(`subject:${subject}`, `ticket:${id}`, 'live')
        }
    }

    const rank = { waiting: 3, review: 3, running: 2, done: 1, idle: 0 }
    for (const a of live()) {
      const parent = `subject:${a.subject}`, space = a.subject.includes('/') ? a.subject.split('/')[0] : a.subject
      const state = a.state === 'done' && toReview(a.sid) ? 'review' : a.state
      node({ id: `agent:${a.sid}`, kind: 'agent', label: a.label, session: a.label, space, parent, state, since: a.since, note: state === 'review' ? `${toReview(a.sid)} commit${toReview(a.sid) > 1 ? 's' : ''} to review` : a.note, agentKind: a.kind,
        ...(a.asks ? { asks: a.asks } : {}), ...(a.live ? { live: a.live } : {}),
        ...(state === 'review' ? { board: { id: `jarvis/review?session=${a.sid}`, url: `../review/index.html?session=${a.sid}`, title: 'Commit review' } } : {}) })
      link(parent, `agent:${a.sid}`, 'live')
      if (a.launchedBy) link(a.launchedBy, `agent:${a.sid}`, 'live')
      if (rank[state] > rank[subjState[parent] ?? 'idle']) subjState[parent] = state
    }
    for (const n of nodes) if (n.kind === 'subject' && subjState[n.id]) n.state = subjState[n.id]
    node({ id: `agent:${SID.radar}`, kind: 'worker', label: 'worker', session: 'radar worker', parent: 'organ:radar', state: 'running', since: radarWorker.since, note: radarWorker.note })
    link('organ:radar', `agent:${SID.radar}`, 'live')

    // agents of one repo see each other; two of them talked
    const has = (sid) => W.agents.has(sid) && !W.agents.get(sid).gone
    if (has(SID.tax) && has(SID.flag)) link(`agent:${SID.tax}`, `agent:${SID.flag}`, 'peer', { repos: ['storefront'], at: W.messages.at(-1)?.at ?? t0 - 90e3, n: 2 + W.messages.length })
    if (has(SID.zoom) && has(SID.perm)) link(`agent:${SID.zoom}`, `agent:${SID.perm}`, 'peer', { repos: ['jarvis'], at: null, n: 0 })
    // tools in use (comets fade over 30 min)
    const uses = [[SID.tax, 'tool:wh-sql', 4], [SID.tax, 'tool:symbol-map', 9], [SID.i18n, 'skill:translations', 2], [SID.flag, 'mod:bridge', 1],
      [SID.zoom, 'tool:board', 3], [SID.zoom, 'mod:peers', 6], [SID.audio, 'tool:tk', 5], [SID.incident, 'tool:dt', 14], [SID.incident, 'tool:kb', 16]]
    const seen = new Set()
    for (const u of [...W.uses].reverse()) if (has(u.sid) && !seen.has(`${u.sid}|${u.node}`)) { seen.add(`${u.sid}|${u.node}`); link(`agent:${u.sid}`, u.node, 'use', { at: u.at }) }
    for (const [sid, t, m] of uses) if (has(sid) && !seen.has(`${sid}|${t}`)) link(`agent:${sid}`, t, 'use', { at: t0 - m * MIN })
    const seed = [
      [40, 'agents.started', `agent:${SID.essay}`, 'agents.started'], [22, 'agents.finished', `agent:${SID.incident}`, 'agents.finished'],
      [14, 'agents.started', `agent:${SID.tax}`, 'agents.started'], [6, 'agents.status.changed', `agent:${SID.flag}`, 'NW-212 busy → waiting'],
      [4, 'agents.started', `agent:${SID.i18n}`, 'agents.started'], [3, 'agents.status.changed', `agent:${SID.perm}`, 'mods-naming busy → waiting'],
    ].map(([m, type, n, label], i) => ({ at: t0 - m * MIN, seq: 9000 + i, type, node: n, label }))
    const ids = new Set(nodes.map((n) => n.id))
    return { at: now, daemon: { up: true, seq: W.seq, age: (now - t0 + 4 * H) / 1000 }, nodes, links,
      events: [...seed, ...W.events].filter((e) => ids.has(e.node)), calls: W.calls.filter((c) => ids.has(c.from) && ids.has(c.to)), messages: W.messages.filter((m) => ids.has(m.from) && ids.has(m.to)) }
  }
  W.notes = []

  function pont(sid, now = Date.now()) {
    const a = W.agents.get(sid)
    if (!a || a.gone) return null
    const busy = a.state === 'running'
    return { sid, subject: a.subject, dir: `~/work/${a.subject.split('/').pop()}`, name: a.label, status: busy ? 'busy' : 'idle', model: 'claude-opus-5-5', account: a.account,
      startedAt: a.turns[0]?.at ?? a.since, updatedAt: now - 2e3, error: null, pid: null, turns: a.turns, pending: a.pending,
      usage: { inputTokens: 120, outputTokens: 18400, costUsd: 0 }, seq: a.seq, busy, turnId: `${sid}-t${a.turns.length}`, via: 'bridge' }
  }
  function thread(sid) {
    const a = W.agents.get(sid)
    if (!a) return { sid, entries: [], pending: null, files: [], last: null }
    const text = a.turns.at(-1)?.blocks?.filter((b) => b.type === 'text').at(-1)?.text ?? a.note
    const at = new Date().toISOString()
    return { sid, entries: [{ role: 'user', text: a.turns[0]?.text ?? '', at }, { role: 'agent', text, at }], pending: null, files: [], last: { text, at, head: text.split('\n')[0], tail: [], hidden: 0, now: null } }
  }

  function burn(now = Date.now()) {
    const drift = (now - t0) / MIN * 0.25
    const curve = (start, end, pct, steps = 24) => Array.from({ length: steps + 1 }, (_, i) => [start + (end - start) * i / steps, Math.round(pct * Math.pow(i / steps, 1.15))])
    const win = (hours, pct, limit, resetIn) => {
      const start = now - (hours * H - resetIn), resetsAt = now + resetIn, perHour = pct / ((now - start) / H)
      return { pct, resetsAt: new Date(resetsAt).toISOString(), limit, perHour, atLimit: null, atFull: null, start: new Date(start).toISOString(),
        points: curve(start, now, pct), gaps: [], projection: [[now, pct], [resetsAt, Math.min(100, pct + perHour * resetIn / H)]] }
    }
    const subjects = [['jarvis', 0.38], ['northwind/checkout', 0.24], ['studio/flashcards', 0.16], ['northwind/incidents', 0.12], ['studio/writing-desk', 0.1]]
    const acct = (month, five, seven) => ({ day: month / 22, month, subjects: subjects.map(([name, share]) => ({ name, usd: month * share, share })),
      models: [{ name: 'claude-opus-5-5', usd: month * 0.9, share: 0.9 }, { name: 'claude-sonnet-5-5', usd: month * 0.1, share: 0.1 }],
      five_hour: win(5, Math.round(five + drift), 80, 2.2 * H), seven_day: win(168, seven, 80, 4 * 24 * H), capacity: { windows: 2, usdPer100: 1400, usdPerMonth: 6000, planUsd: 180, ratio: 30 } })
    const start = now - 28 * 24 * H, end = now + 3 * 24 * H
    return { at: new Date(now).toISOString(), accounts: {
      team: acct(640, 34, 41), 'team·': acct(1180, 12, 58),
      litellm: { day: 4, month: 210, subjects: subjects.map(([name, share]) => ({ name, usd: 210 * share, share })), models: [{ name: 'claude-sonnet-5-5', usd: 210, share: 1 }],
        budget: { start: new Date(start).toISOString(), end: new Date(end).toISOString(), budget: 500, spent: 210, day: 4, dayBudget: 50, points: curve(start, now, 210), ideal: [[start, 0], [end, 500]], perWorkday: 10.5, projected: 260, key: { spend: 4, max: 70 } } },
    } }
  }

  function pile(subject) {
    const p = PILES[subject] ?? { ready: [], refine: [], blocked: [], running: [] }
    const free = (rows) => rows.filter(([id]) => !launched.has(id))
    return { project: { name: subject, url: 'https://example.com/tickets' }, tracker: 'files',
      refine: free(p.refine).map((r) => pileItem(r, 'Ready', subject)), running: p.running.map((r) => pileItem(r, 'In Progress', subject)),
      ready: free(p.ready).map((r) => pileItem(r, 'Ready', subject)), after: free(p.blocked).map((r) => pileItem(r, 'Blocked', subject)) }
  }
  function sujet(subject) {
    const rows = live().filter((a) => a.subject === subject)
    const lastText = (a) => a.turns.at(-1)?.blocks?.filter((b) => b.type === 'text').at(-1)?.text ?? a.note
    return {
      subject,
      waits: rows.flatMap((a) => a.state === 'waiting' ? [{ id: `q:${a.sid}`, kind: 'question', sid: a.sid, title: `${a.label} attend : ${a.note}`, detail: a.note, since: a.since }]
        : a.state === 'done' && !toReview(a.sid) ? [{ id: `e:${a.sid}`, kind: a.stepClosed ? 'etape' : 'fini', sid: a.sid, title: `${a.label}: turn over`, detail: lastText(a), since: a.since }] : []),
      agents: rows.map((a) => ({ sid: a.sid, name: a.label, status: a.state === 'running' ? 'busy' : a.state === 'waiting' ? 'waiting' : 'idle', waitingFor: a.state === 'waiting' ? a.note : null,
        since: a.since, last: a.state === 'running' ? (a.live?.gist || a.note) : lastText(a), kind: 'interactive', review: toReview(a.sid) })),
      closed: [...W.closed.filter((c) => c.subject === subject), ...(subject === 'northwind/checkout' ? [{ sid: 'a1c0ffee-0000-4a11-8000-0000000000c1', name: 'NW-208', endedAt: t0 - 5 * H }, { sid: 'a1c0ffee-0000-4a11-8000-0000000000c2', name: 'checkout-a11y', endedAt: t0 - 26 * H }] : [])],
    }
  }
  function queue() {
    return Object.entries(commits).filter(([k]) => reviewState.get(k) !== 'gone').map(([k, c]) => ({ id: k, repo: c.repo, sha: c.sha, full: c.full, message: c.message, at: c.at, level: c.level, label: LEVEL[c.level],
      summary: c.summary, attention: c.attention.length, session: c.session, state: reviewState.get(k), canValidate: c.canValidate, blockedBy: c.blockedBy, carries: 0 }))
      .sort((a, b) => a.repo.localeCompare(b.repo) || a.at.localeCompare(b.at))
  }
  function commit(repo, sha) {
    const c = commits[`${repo}:${sha}`]
    return c ? { ...c, label: LEVEL[c.level] } : null
  }

  function source(name, p = {}, now = Date.now()) {
    switch (name) {
      case 'brain': return brain(now)
      case 'burn': return burn(now)
      case 'bridge': case 'pont': return pont(p.sid, now)
      case 'thread': return thread(p.sid)
      case 'sujet': return sujet(p.subject)
      case 'pile': return pile(p.subject)
      case 'ideas': case 'proofs': return []
      case 'queue': return queue()
      case 'commit': return commit(p.repo, p.sha)
      case 'confidence': return CONFIDENCE
      case 'lessons': return lessons
      default: return undefined
    }
  }
  const lessons = LESSONS(t0)
  // the topic a source is pushed again on (world.tick's dirty set)
  const topic = (name, p = {}) => ({ brain: 'brain', burn: 'burn', bridge: `bridge:${p.sid}`, pont: `bridge:${p.sid}`, thread: `thread:${p.sid}`, sujet: `sujet:${p.subject}`, pile: `pile:${p.subject}`, queue: 'queue', commit: 'queue', lessons: 'lessons' })[name] ?? name

  // ---- gestures: what the visitor's clicks would do in the real Jarvis, played on the world --------------------------
  const REAL = 'In the real Jarvis'
  function act(name, p = {}) {
    const a = p.sid ? W.agents.get(p.sid) : null
    const done = (output) => ({ ok: true, output })
    switch (name) {
      case 'bridgeCard': {
        if (!a?.pending) return done('')
        let v = null
        try { v = JSON.parse(p.value) } catch {}
        const choice = typeof v === 'string' ? v : v?.label ?? v?.option ?? (v && typeof v === 'object' ? Object.values(v).find((x) => typeof x === 'string') : null) ?? 'Flag first, one market'
        const first = /flag/i.test(choice)
        resume(a, choice, first ? [
          [1, ['text', 'Behind a flag, then: one market first, the others on Monday.']],
          [4, ['tool', T.edit('src/flags.ts', 'flag rounding-per-line: on for one market')]],
          [7, ['tool', T.bash('npm test', '43 passed')]],
          [6, ['tool', T.dt('4e1a9c2', 'storefront 4e1a9c2: releasable')]],
          [5, ['done', 'Rollout ready: the fix ships behind `rounding-per-line`, on for one market.\n\n- Flag on for one market, off elsewhere: undo in one click\n- 43 tests green; the refund rate is watched for 48 h\n\n👉 The other markets open on Monday, when the flag has held.', 'done']],
        ] : [
          [1, ['text', 'All markets at once: I watch the refund rate for 48 h after the release.']],
          [5, ['tool', T.bash('npm test', '42 passed')]],
          [6, ['tool', T.dt('4e1a9c2', 'storefront 4e1a9c2: releasable')]],
          [5, ['done', 'Released to every market.\n\n- 42 tests green\n- Refund rate watched for 48 h; a rollback is a deploy\n\n✅ Nothing waits on you.', 'done']],
        ])
        return done(`${REAL}, your choice goes back to the agent as the answer of its card, and it carries on.`)
      }
      case 'bridgeAnswer': case 'answerChoice': case 'answerText': case 'answerAll': {
        if (a) resume(a, p.choice ?? p.text ?? 'Answered.', [[2, ['done', 'Noted, carrying on with your answer.\n\n✅ Nothing waits on you.', 'done']]])
        return done(`${REAL}, the answer is typed into the agent's session.`)
      }
      case 'bridgeAllow': case 'bridgeDeny': {
        if (!a?.pending) return done('')
        const allow = name === 'bridgeAllow'
        a.turns.push({ role: 'assistant', at: Date.now(), done: false, blocks: [{ type: 'tool', id: `toolu_mv_${Date.now()}`, name: 'Bash', summary: 'git mv boards/cockpit boards/archive/cockpit',
          input: { command: 'git mv boards/cockpit boards/archive/cockpit' }, result: allow ? 'renamed boards/cockpit → boards/archive/cockpit' : 'denied by you', done: true }] })
        a.pending = null; a.asks = null; a.state = 'running'; a.since = Date.now()
        a.script = allow ? [
          [3, ['tool', T.edit('boards/archive/README.md')]],
          [6, ['tool', T.bash('node --test tools/board-cli/*.test.mjs', '18 passed')]],
          [5, ['done', 'Archived: `boards/archive/cockpit`, its history kept by git mv.\n\n✅ Nothing waits on you.', 'done']],
        ] : [[3, ['done', 'Left in place: nothing moved.\n\n❓ Tell me where it should go instead.', 'done']]]
        a.nextAt = Date.now() + 2500
        ev('agents.status.changed', `agent:${a.sid}`, `${a.label} waiting → busy`)
        touch(a)
        return done(`${REAL}, the tool call runs again with your ${allow ? 'permission' : 'refusal'}.`)
      }
      case 'bridgeSend': case 'reply': {
        if (a && p.text) {
          if (a.state === 'running') { turnOf(a).blocks.push({ type: 'text', text: `↳ queued from you: “${p.text}”`, done: true, key: `q:${Date.now()}` }); touch(a) }
          else resume(a, p.text, [[2, ['text', 'Taking it into account.']], [5, ['done', `Done as you asked: “${p.text}”.\n\n(Demo: no model runs here; in the real Jarvis your message reaches the agent's session.)`, 'done']]])
        }
        return done(`${REAL}, the message goes into the agent's session (queued while a turn runs).`)
      }
      case 'bridgeInterrupt': case 'stop': {
        if (a) {
          const t = turnOf(a)
          if (name === 'stop') { a.gone = true; W.closed.push({ sid: a.sid, name: a.label, endedAt: Date.now(), subject: a.subject }); ev('agents.finished', `subject:${a.subject}`, 'agents.stopped') }
          else { a.script = []; if (t && !t.done) { t.done = true; t.ms = Date.now() - t.at; t.blocks.push({ type: 'text', text: 'Interrupted.', done: true, key: `i:${Date.now()}` }) } a.state = 'done'; a.since = Date.now(); a.note = 'Interrupted.' }
          touch(a); W.dirty.add('brain')
        }
        return done(`${REAL}, this ${name === 'stop' ? 'stops the agent' : 'interrupts the turn'}.`)
      }
      case 'close': case 'closeDone': {
        if (a) { a.gone = true; W.closed.push({ sid: a.sid, name: a.label, endedAt: Date.now(), subject: a.subject }); touch(a); W.dirty.add(`sujet:${a.subject}`) }
        return done(`${REAL}, the session closes${name === 'closeDone' ? ' and its ticket goes to Done' : ''}; jarvisd refuses while the subject's state is not committed.`)
      }
      case 'reopen': {
        const c = W.closed.find((x) => x.sid === p.sid)
        if (c && W.agents.has(c.sid)) { W.agents.get(c.sid).gone = false; W.closed = W.closed.filter((x) => x !== c); touch(W.agents.get(c.sid)) }
        return done(`${REAL}, the closed session is resumed in a new terminal tab.`)
      }
      case 'rename': {
        if (a && p.name) { a.label = p.name; touch(a) }
        return done(`${REAL}, the name goes to the terminal tab and the Claude session too.`)
      }
      case 'launch': {
        const subject = p.subject ?? 'northwind/adhoc'
        const pileOf = PILES[subject]
        const id = Object.values(pileOf ?? {}).flat().map((r) => r[0]).find((x) => String(p.prompt ?? '').startsWith(x))
        if (/^Sort the subject/.test(p.prompt ?? '')) return done(`${REAL}, an agent reads each ticket and labels the ones ready for an agent.`)
        if (id) launched.add(id)
        const label = id ?? (String(p.prompt ?? 'adhoc').split(/\s+/).slice(0, 3).join('-').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 22) || 'agent')
        const sid = newSid()
        const na = agent({ sid, label, subject, state: 'running', since: Date.now(), note: 'Starting…', live: { now: null, gist: '' } })
        const ticket = id ? Object.values(pileOf).flat().find((r) => r[0] === id) : null
        na.turns.push({ role: 'user', text: p.prompt ?? '', at: Date.now(), uuid: `${sid}-u0` })
        na.turns.push({ role: 'assistant', at: Date.now() + 800, done: false, blocks: [] })
        na.script = [
          [1, ['text', ticket ? `I take ${id}: ${ticket[1].toLowerCase()}. I read the ticket and the code it points to first.` : 'I read the subject first, then the code it points to.']],
          [3, ['tool', ticket ? T.tk(id, `${id} ${ticket[1]} · In Progress`) : T.kb(subject, 'subject notes loaded')]],
          [6, ['tool', T.smap(ticket?.[2].match(/`([^`]+)`/)?.[1] ?? 'src/', '9 symbols')]],
          [7, ['tool', T.edit(ticket?.[2].match(/`([^`]+)`/)?.[1] ?? 'src/index.ts')]],
          [8, ['tool', T.bash('npm test', 'all green')]],
          [5, ['done', `${ticket ? ticket[1] : 'Done'}: implemented and tested.\n\n(Demo: this agent is scripted; in the real Jarvis a Claude Code session runs on the ticket, in its own terminal tab, and its commit goes to the review.)\n\n✅ Nothing waits on you.`, 'done']],
        ]
        na.nextAt = Date.now() + 1500
        ev('agents.started', `agent:${sid}`, 'agents.started')
        W.dirty.add(`pile:${subject}`); W.dirty.add(`sujet:${subject}`)
        return done(`${REAL}, this starts a Claude Code session on ${id ?? 'your instruction'}, in the subject's folder, in a new terminal tab.`)
      }
      case 'validate': {
        const k = `${p.repo}:${p.sha}`
        if (commits[k]) {
          reviewState.set(k, 'gone')
          for (const c of Object.values(commits)) if (c.blockedBy && k.endsWith(c.blockedBy)) { c.canValidate = true; c.blockedBy = '' }
          const s = commits[k].session, ag = W.agents.get(s)
          if (ag) { ag.note = toReview(s) ? `${toReview(s)} commit${toReview(s) > 1 ? 's' : ''} to review` : 'Commits validated and pushed.'; if (!toReview(s)) { ag.state = 'done'; ag.since = Date.now() } touch(ag) }
          W.dirty.add('queue'); W.dirty.add('brain')
        }
        return done(`Demo: nothing is pushed. ${REAL}, this pushes the commit (and the ones it carries) to ${p.repo}.`)
      }
      case 'rework': {
        const k = `${p.repo}:${p.sha}`
        if (commits[k]) {
          reviewState.set(k, 'gone')
          const s = commits[k].session, ag = W.agents.get(s)
          if (ag) resume(ag, `Review: ${p.comment}`, [[2, ['text', 'Taking the review into account.']], [6, ['tool', T.edit(commits[k].files[0].path)]], [7, ['tool', T.bash('npm test', 'all green')]],
            [5, ['done', 'Reworked as asked; the new commit goes back to the judge first.\n\n(Demo: scripted; in the real Jarvis your comment reaches the agent\'s session.)', 'done']]])
          W.dirty.add('queue'); W.dirty.add('brain')
        }
        return done(`Demo: ${REAL.toLowerCase()}, your comment goes to the agent's session and the commit leaves the queue until it is fixed.`)
      }
      case 'approve': case 'reject': case 'drop': {
        const l = lessons.find((x) => x.id === p.id)
        if (l) { l.status = name === 'approve' ? 'active' : name === 'drop' ? 'dropped' : 'rejected'; if (name === 'approve') l.approvedAt = new Date().toISOString(); W.dirty.add('lessons') }
        return done(`${REAL}, the lesson ${name === 'approve' ? 'enters the judge\'s instructions' : 'leaves them'}.`)
      }
      case 'learn': return done(`${REAL}, an agent reads the commits where the judge's level was wrong and proposes lessons, replayed on past reviews first.`)
      case 'openIdea': case 'openFile': return done(`${REAL}, this opens the commit in the IDE.`)
      case 'openProof': return done('The proofs are on this page.')
      case 'focus': case 'cmux': return done(`${REAL}, this brings the agent's terminal tab to the front.`)
      case 'kbSearch': return done(`${REAL}, this searches the knowledge notes the agents wrote.`)
      case 'radarBrief': return done(`${REAL}, the radar writes a brief of the next meeting.`)
      case 'hushToggle': return done(`${REAL}, this mutes or unmutes the mic of the call.`)
      case 'hushShare': return done(`${REAL}, this shares the centre of the screen in the call.`)
      case 'ktloTick': return done(`${REAL}, KTLO runs a pass: each task due is checked by a script, an agent wakes only on a new fact.`)
      case 'ideaAdd': case 'ideaLaunch': case 'ideaDrop': return done(`${REAL}, the draft is kept for later in the subject.`)
      case 'ticketOpen': return done(`${REAL}, this opens the ticket.`)
      default: return done(`${REAL}, this runs “${name}”.`)
    }
  }

  // kb notes the agents write show up in the memory
  const noteHook = (a, s) => {
    if (s[0] === 'tool' && s[1][4] === 'tool:kb' && /^kb note/.test(s[1][1])) {
      W.notes.push({ at: Date.now(), row: { kind: 'note', key: s[1][1].replace('kb note ', ''), text: s[1][3].replace(/^noted: /, ''), source: `agent:${a.label}`, date: new Date().toISOString().slice(0, 10) } })
      W.dirty.add('brain')
    }
  }

  return { source, act, tick, topic, toasts: W.toasts, t0 }
}
