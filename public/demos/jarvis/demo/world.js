// The fictional world of the Jarvis demo, alive: the same shapes as the real sources of the boards (brain, bridge,
// thread, burn, sujet, pile, review), computed in the browser, nothing real. Floris pilots agents in four spaces:
// jarvis (the system itself), northwind (a made-up online grocery shop), studio (side projects), floris (personal).
// Every time is relative to the page load. Agents work through small scripts (a tool, a sentence, a finish), a trigger
// fires, a commit arrives in the review; a gesture of the visitor (answer, allow, launch, validate) moves the world as
// it would move the real one, minus the agent behind it. It speaks the page's language (the board's <html lang>): every
// text is written in both, L(english, french); names, code, commands and the output of standard tools stay as they are.

const MIN = 60e3, H = 3600e3, S = 1e3
const FR = globalThis.document?.documentElement?.lang === 'fr'
const L = (en, fr) => (FR ? fr : en)

export const SPACES = ['jarvis', 'northwind', 'studio', 'floris']

const SUBJECTS = [
  ['jarvis', 'jarvis', 1, L('The system above the agents: spaces, subjects, triggers, review.', 'Le système au-dessus des agents : espaces, sujets, déclencheurs, revue.')],
  ['northwind/checkout', 'checkout', 0.95, L('One-page checkout, rolling out market by market.', 'Checkout en une page, déployé marché par marché.')],
  ['northwind/search', 'search', 0.62, L('Typo-tolerant product search.', 'Recherche de produits tolérante aux fautes de frappe.')],
  ['northwind/incidents', 'incidents', 0.45, L('Production incidents, one agent per alert.', 'Incidents de production, un agent par alerte.')],
  ['northwind/i18n', 'i18n', 0.22, L('Store copy in six languages, translated by agents.', 'Les textes de la boutique en six langues, traduits par des agents.')],
  ['northwind/adhoc', 'adhoc', 0.1, ''],
  ['studio/flashcards', 'flashcards', 0.78, L('A flashcards app for kids learning to read.', 'Une appli de cartes pour les enfants qui apprennent à lire.')],
  ['studio/writing-desk', 'writing-desk', 0.5, L('A writing workshop: prompts, drafts, feedback.', 'Un atelier d’écriture : consignes, brouillons, retours.')],
  ['studio/adhoc', 'adhoc', 0, ''],
  ['floris/garden', 'garden', 0.25, L('Vegetable garden planner: sowing calendar by plot.', 'Planning du potager : calendrier des semis par parcelle.')],
  ['floris/running', 'running', 0, L('Marathon plan, read from the watch exports.', 'Plan marathon, lu dans les exports de la montre.')],
  ['floris/adhoc', 'adhoc', 0, ''],
]
const MODS = [
  ['review', L("judges agents' commits", 'juge les commits d’agents')], ['guard', L('guards without a process', 'gardes sans process')], ['quota', L('keeps plans in budget', 'garde les forfaits')],
  ['board', L('session ↔ boards', 'relie la session aux boards')], ['handoff', L('session ends and handoff', 'fins de session et passation')], ['agent-name', L('one name, three places', 'un nom, trois endroits')],
  ['peers', L('agents of one repo', 'agents d’un même dépôt')], ['next-steps', L('leads when a subject opens', 'pistes à l’ouverture d’un sujet')], ['evening', L('helps to log off', 'aide à déconnecter')],
  ['bridge', L('the session talks to jarvisd', 'la session parle à jarvisd')], ['statusline', L('status line', 'ligne d’état')],
]
const SKILLS = [
  ['board', L('build a board', 'construire un board')], ['retro', L('end-of-session lessons', 'leçons de fin de session')], ['watch', L('watch a task', 'surveiller une tâche')],
  ['deploy-prod', L('ship a repo to prod', 'mise en prod d’un repo')], ['prod-error-fix', L('triage prod errors', 'trier les erreurs de prod')], ['figma', L('Figma export', 'export Figma')],
  ['release-notes', L('notes from merged work', 'notes du travail fusionné')], ['translations', L('copy in every language', 'les textes dans toutes les langues')],
]
const TOOLS = [
  ['tk', L('one pile, two trackers', 'une pile, deux trackers')], ['wip', L('what is left to push', 'ce qui reste à pousser')], ['review', L("review agents' commits", 'revue des commits d’agents')],
  ['conso', L('plans, account to use', 'forfaits, compte à prendre')], ['hush', L('mute, dictate', 'couper le micro, dicter')], ['deck', L('Jarvis keys by the Dock', 'touches Jarvis près du Dock')],
  ['ktlo', L('recurring upkeep', 'maintenance récurrente')], ['sess', L('find a session', 'retrouver une session')], ['kb', L('domain knowledge', 'connaissance métier')], ['slk', L('Slack as me', 'Slack à mon nom')],
  ['symbol-map', L('shape of a file', 'forme d’un fichier')], ['flow-map', L('flow of a backend', 'flux d’un backend')], ['dt', L('is this commit in prod', 'ce commit est-il en prod')],
  ['meeting', L('live meeting register', 'registre de réunion en direct')], ['veille', L('subjects on watch', 'sujets en veille')], ['board', L('board hub', 'hub des boards')],
  ['pairs', L('peer reviews', 'avis de pairs')], ['wh-sql', L('read-only warehouse SQL', 'SQL de l’entrepôt, en lecture seule')], ['lin', L('tickets, one line each', 'tickets, une ligne chacun')],
]
const MODULES = [
  ['agents', L('Lists live agent sessions on every account: subject, name, who waits for an answer, who closed in the last 24 h.', 'Liste les sessions d’agent vivantes sur tous les comptes : sujet, nom, qui attend une réponse, qui s’est fermé depuis 24 h.')],
  ['attention', L('Keeps the queue of what waits for Floris: questions asked, turns just finished.', 'Tient la file de ce qui attend Floris : questions posées, tours qui viennent de finir.')],
  ['briefs', L("Keeps each subject's leads fresh: a model rewrites them only when something moved.", 'Tient à jour les pistes de chaque sujet : un modèle ne les réécrit que si quelque chose a bougé.')],
  ['dictation', L('Dictation from the right ⌘ key, typed into the focused field.', 'Dictée par la touche ⌘ de droite, tapée dans le champ actif.')],
  ['pont', L('Each session talks to jarvisd: live turns, questions and cards answered from the brain.', 'Chaque session parle à jarvisd : tours en direct, questions et cartes répondues depuis le cerveau.')],
  ['radar', L('Sorts Slack and meetings into what needs Floris today.', 'Trie Slack et les réunions : ce qui demande Floris aujourd’hui.')],
  ['triggers', L('Event → notes concerned → a nudge or a prep task launched in the right subject.', 'Événement → notes concernées → un rappel ou une tâche de préparation lancée dans le bon sujet.')],
  ['usage', L('Burn of the plans, the account to use next.', 'Consommation des forfaits, le compte à prendre ensuite.')],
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
  kbNote: (key, res = L('noted', 'noté')) => ['Bash', `kb note ${key}`, { command: `kb note ${key} "…" --source code` }, res, 'tool:kb'],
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
const LEVEL = { none: L('Nothing to see', 'Rien à voir'), skim: L('Skim', 'Survol'), careful: L('Careful read', 'Lecture attentive'), colleague: L("A colleague's review", 'Revue d’un collègue'), pending: L('Being judged', 'En cours de jugement') }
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
      summary: L('Search forgives one typo on words of 4 letters or more ("bannana" finds bananas); exact matches still come first.', 'La recherche pardonne une faute de frappe sur les mots de 4 lettres ou plus (« bannana » trouve les bananes) ; les correspondances exactes restent en tête.'),
      whyLevel: L('It changes what every customer finds: how far a typo may go is a product rule, not only code. One threshold decides it, the agent chose it alone.', 'Cela change ce que trouve chaque client : jusqu’où va une faute de frappe est une règle produit, pas seulement du code. Un seul seuil en décide, et l’agent l’a choisi seul.'),
      reasons: [{ level: 'careful', why: L('A ranking rule changed (exact first, then fuzzy): customers see other products for the same query.', 'Une règle de classement a changé (l’exact d’abord, puis l’approché) : les clients voient d’autres produits pour la même requête.') }],
      demanded: [{ proof: 'business_cases', what: L('Show what one typo matches on short words (tea, pea, sea).', 'Montrer ce qu’une faute de frappe trouve sur les mots courts (tea, pea, sea).'), why: L('A one-letter distance on a 3-letter word matches half the catalogue.', 'Une distance d’une lettre sur un mot de 3 lettres trouve la moitié du catalogue.') }],
      unproven: [{ proof: 'measure', what: L('Latency measured on the 2 000-product fixture only, not on the 40 000-product production index.', 'Latence mesurée sur le jeu de test de 2 000 produits seulement, pas sur l’index de production de 40 000 produits.'), why: L('The distance is computed per token: cost grows with the catalogue.', 'La distance est calculée par mot : le coût croît avec le catalogue.') }],
      rounds: 2,
      proofList: [
        proof('test', L('vitest src/search after the last edit: 64 passed', 'vitest src/search après la dernière modification : 64 réussis')), proof('lint', L('eslint + tsc: clean', 'eslint + tsc : propre')),
        proof('business_cases', L('20 misspellings from last month\'s empty searches: 18 now find the product', '20 fautes tirées des recherches vides du mois dernier : 18 trouvent maintenant le produit'), true, L('bannana → Banana, loose · orgnaic milk → Organic whole milk · brocoli → Broccoli 400 g · … 2 left: "chocolat" (French spelling, 2 edits), "eggz" (3 letters + z). Short words stay exact: "tea" no longer finds peas.', 'bannana → Banana, loose · orgnaic milk → Organic whole milk · brocoli → Broccoli 400 g · … 2 restent : « chocolat » (orthographe française, 2 modifications), « eggz » (3 lettres + z). Les mots courts restent exacts : « tea » ne trouve plus les petits pois.')),
        proof('measure', L('p95 of /search on the fixture: 41 ms → 47 ms', 'p95 de /search sur le jeu de test : 41 ms → 47 ms'), true, L('200 queries replayed from the logs, before and after, same machine.', '200 requêtes rejouées depuis les logs, avant et après, sur la même machine.'), { run: false }),
        proof('screenshot', L('Results page for "bannana", desktop and mobile', 'Page de résultats pour « bannana », ordinateur et mobile'), true, '', { captured: true }),
      ],
      attention: [{
        question: L('Words of 3 letters stay exact, so "tee" finds nothing (no tea). The agent picked 4 as the threshold without asking: is that the rule you want?', 'Les mots de 3 lettres restent exacts, donc « tee » ne trouve rien (pas de « tea »). L’agent a choisi 4 comme seuil sans demander : est-ce la règle que tu veux ?'),
        axis: 'business_rule', file: 'src/search/match.ts', line: 6, why: L('A threshold that decides what customers see, chosen alone by the agent.', 'Un seuil qui décide de ce que voient les clients, choisi seul par l’agent.'), anchor: 'const MIN_FUZZY = 4',
        excerpt: { anchored: true, lines: ex([[' ', 4, '// One typo (insert, delete, swap, replace) is forgiven on a word of 4 letters or more:'], ['+', 5, '// "bannana" finds banana, "tea" stays tea.'], ['+', 6, 'const MIN_FUZZY = 4', [6, 19]]]) },
      }],
      unpinned: [], decisions: [{ choice: L('Edit distance ≤ 1, computed in memory', 'Distance d’édition ≤ 1, calculée en mémoire'), alternative: L('a trigram index in the database', 'un index de trigrammes dans la base'), why: L('No migration; the catalogue fits in memory.', 'Pas de migration ; le catalogue tient en mémoire.'), file: 'src/search/match.ts', line: 8 }],
      proofs: 5, shots: 1, missing: [], proofPage: true, review: null, opened: false, canValidate: true, blockedBy: '', pushed: false, carries: [],
      files: [
        { path: 'src/search/match.ts', from: 'src/search/match.ts', status: 'modified', add: 24, del: 3, binary: false, before: MATCH_BEFORE, after: MATCH_AFTER, attention: [0] },
        { path: 'src/search/match.test.ts', from: 'src/search/match.test.ts', status: 'added', add: 20, del: 0, binary: false, before: '', after: TEST_AFTER, attention: [] },
      ],
    },
    'storefront:8b41d07c2e': {
      repo: 'storefront', sha: '8b41d07c2e', full: '8b41d07c2e19a3f5b7d0c2e4f6a8b1d3e5f7a9c0', message: 'test(search): last month\'s misspellings as cases', body: '',
      at: iso(36 * MIN), session: SID.typo, level: 'skim',
      summary: L('Adds the misspellings customers typed last month (searches with no result) as test cases.', 'Ajoute en cas de test les fautes tapées par les clients le mois dernier (recherches sans résultat).'),
      whyLevel: L('Test data only, no production code.', 'Données de test seulement, aucun code de production.'), reasons: [], demanded: [], unproven: [], rounds: 1,
      proofList: [proof('test', L('vitest src/search: 73 passed', 'vitest src/search : 73 réussis')), proof('lint', L('eslint + tsc: clean', 'eslint + tsc : propre'))],
      attention: [], unpinned: [], decisions: [], proofs: 2, shots: 0, missing: [], proofPage: true, review: null, opened: false,
      canValidate: false, blockedBy: '3f9c2e1a7b', pushed: false, carries: [],
      files: [{ path: 'src/search/cases.json', from: 'src/search/cases.json', status: 'added', add: 5, del: 0, binary: false, before: '', after: CASES_AFTER, attention: [] }],
    },
  }
}
const JARVIS_COMMIT = (t) => ({
  repo: 'jarvis', sha: 'c7e2a90d14', full: 'c7e2a90d14b8f3e6a2c5d7f9b1e3a5c7d9f0b2e4', message: 'fix(cerveau): a click opens the card, the map stays still', body: '',
  at: new Date(t).toISOString(), session: SID.zoom, level: 'skim',
  summary: L('Selecting a node no longer re-lays the graph out: the card opens on the right, every node keeps its place.', 'Sélectionner un nœud ne recalcule plus la disposition du graphe : la carte s’ouvre à droite, chaque nœud garde sa place.'),
  whyLevel: L('One line removed in the brain page, covered by the graph tests.', 'Une ligne retirée dans la page du cerveau, couverte par les tests du graphe.'), reasons: [], demanded: [], unproven: [], rounds: 1,
  proofList: [
    { kind: 'test', label: L('node --test boards/cerveau/tests: 31 passed', 'node --test boards/cerveau/tests : 31 réussis'), run: false, ok: true, captured: false, text: '', tail: '', img: null },
    { kind: 'screenshot', label: L('Positions of all nodes before and after 20 clicks: identical', 'Positions de tous les nœuds avant et après 20 clics : identiques'), run: false, ok: true, captured: true, text: '', tail: '', img: null },
  ],
  attention: [], unpinned: [], decisions: [], proofs: 2, shots: 1, missing: [], proofPage: true, review: null, opened: false, canValidate: true, blockedBy: '', pushed: false, carries: [],
  files: [{ path: 'boards/cerveau/board.js', from: 'boards/cerveau/board.js', status: 'modified', add: 1, del: 2, binary: false, before: BOARD_BEFORE, after: BOARD_AFTER, attention: [] }],
})
const CONFIDENCE = [
  ['jarvis', 'none', 46, 100, 0, 3, 0, '', L('push auto (nothing to see)', 'push auto (rien à voir)')], ['jarvis', 'skim', 38, 95, 0, 2, 1, '', ''], ['jarvis', 'careful', 9, 89, 1, 0, 0, '2026-10-12', ''],
  ['storefront', 'none', 31, 97, 0, 1, 0, '', ''], ['storefront', 'skim', 27, 93, 1, 1, 2, '2026-10-21', ''], ['storefront', 'careful', 14, 86, 0, 2, 1, '', ''],
  ['storefront', 'colleague', 6, 100, 0, 0, 1, '', ''], ['flashcards', 'none', 22, 100, 0, 0, 0, '', ''], ['flashcards', 'skim', 18, 94, 0, 1, 0, '', ''],
  ['writing-desk', 'skim', 11, 91, 0, 1, 0, '', ''], ['garden', 'none', 7, 100, 0, 0, 0, '', ''],
].map(([repo, level, n, agree, missed, cautious, pending, lastMiss, proposal]) => ({ id: `${repo}|${level}`, repo, level, label: LEVEL[level], n, agree, missed, cautious, pending, lastMiss, proposal }))
const LESSONS = (t0) => [
  { id: 'l3k9a1fq2b7c', scope: 'storefront', text: L('A change to how prices, taxes or totals are rounded is a careful read, even when the diff is one line: a cent off on every basket is the costliest bug of the shop.', 'Un changement dans l’arrondi des prix, des taxes ou des totaux est une lecture attentive, même quand le diff fait une ligne : un centime faux sur chaque panier est le bug le plus coûteux de la boutique.'),
    examples: [L('storefront 1d4e7a2c90 (rounding of the delivery fee)', 'storefront 1d4e7a2c90 (arrondi des frais de livraison)')], base: { missed: 1, cautious: 2, n: 6 }, with: { missed: 0, cautious: 2, n: 6 },
    approvedAt: new Date(t0 - 9 * 24 * H).toISOString(), status: 'active', effect: L('misses 1→0 · too cautious 2→2 (of 6)', 'ratés 1→0 · trop prudent 2→2 (sur 6)') },
  { id: 'l7q2m8x4c1d9', scope: 'global', text: L('A commit that only moves or renames files, with no change of content, is nothing to see, whatever the number of files.', 'Un commit qui ne fait que déplacer ou renommer des fichiers, sans changer leur contenu, est « rien à voir », quel que soit le nombre de fichiers.'),
    examples: [L('jarvis 5a7c9e1b3d (boards moved to archive/)', 'jarvis 5a7c9e1b3d (boards déplacés dans archive/)'), L('flashcards 2e4f6a8c0b (decks renamed)', 'flashcards 2e4f6a8c0b (paquets renommés)')], base: { missed: 0, cautious: 3, n: 9 }, with: { missed: 0, cautious: 1, n: 9 },
    approvedAt: null, status: 'proposed', effect: L('misses 0→0 · too cautious 3→1 (of 9)', 'ratés 0→0 · trop prudent 3→1 (sur 9)') },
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
    note: L('Rounding is off by one cent on baskets with mixed VAT rates; the fix is in, tests running.', 'L’arrondi est faux d’un centime sur les paniers à taux de TVA mixtes ; le correctif est en place, tests en cours.'),
    live: { now: { tool: 'Bash', what: 'npm test -- basket-tax' }, gist: L('Rounding is off by one cent on mixed VAT baskets.', 'L’arrondi est faux d’un centime sur les paniers à TVA mixte.') } })
  say(tax, L('Customers in two markets see totals off by one cent. Find why and fix it, with a test.', 'Dans deux marchés, des clients voient des totaux faux d’un centime. Trouve pourquoi et corrige, avec un test.'), [
    L('I reproduce it first with a basket mixing 5.5 % and 20 % items.', 'Je le reproduis d’abord avec un panier qui mêle des articles à 5,5 % et à 20 %.'),
    T.kb(L('basket total rounding', 'arrondi du total du panier'), L('pg:shop/baskets — totals are computed in src/basket/tax.ts, rounded to the cent', 'pg:shop/baskets — les totaux sont calculés dans src/basket/tax.ts, arrondis au centime')),
    T.smap('src/basket/tax.ts', L('12 symbols · roundTotal(), vatOf(), lineTotal()', '12 symboles · roundTotal(), vatOf(), lineTotal()')),
    T.bash('npm test -- basket-tax', '1 failed, 41 passed: expected 23.17, got 23.16'),
    L('The total rounds the VAT once on the whole basket; each line must be rounded first, as on the invoice.', 'Le total arrondit la TVA une seule fois sur tout le panier ; chaque ligne doit être arrondie d’abord, comme sur la facture.'),
    T.edit('src/basket/tax.ts'),
  ], 14)
  tax.script = [
    [2, ['tool', T.bash('npm test -- basket-tax', '42 passed')]],
    [7, ['text', L('Green: the two reported baskets now match their invoices to the cent.', 'Vert : les deux paniers signalés correspondent maintenant à leur facture au centime près.')]],
    [4, ['tool', T.sql(L('share of last week\'s baskets with mixed VAT rates', 'part des paniers de la semaine dernière à taux de TVA mixtes'), L('18 % of 41 200 baskets', '18 % de 41 200 paniers'))]],
    [5, ['message', SID.flag, L('Fix green on my branch: rebase on it before the flag work.', 'Correctif vert sur ma branche : rebase dessus avant le travail sur le flag.')]],
    [4, ['tool', T.kbNote('pg:shop/baskets.vat', L('noted: VAT is rounded per line, then summed (invoice rule)', 'noté : la TVA est arrondie par ligne, puis sommée (règle de la facture)'))]],
    [5, ['done', L('Fixed: VAT is rounded per line, then summed, as on the invoice.\n\n- `src/basket/tax.ts`: round each line, then add\n- Regression test with the two reported baskets, anonymised\n- 18 % of last week\'s baskets mix VAT rates: all were exposed\n\n```jarvis-card\n{"kind":"delivery","verdict":"**Fixed**: totals match the invoices to the cent.","items":[{"state":"ok","text":"Bug reproduced: 1 cent off on mixed VAT","proof":"test red"},{"state":"ok","text":"Round per line, then sum","proof":"42 tests green"},{"state":"ok","text":"Exposure measured","proof":"18 % of baskets"},{"state":"wait","text":"Rollout to the markets","proof":"NW-212"}],"commits":[{"repo":"storefront","sha":"4e1a9c2","title":"fix(basket): round VAT per line","state":"local"}]}\n```\n\n✅ Commit ready; NW-212 takes the rollout.', 'Corrigé : la TVA est arrondie par ligne, puis sommée, comme sur la facture.\n\n- `src/basket/tax.ts` : arrondir chaque ligne, puis additionner\n- Test de non-régression avec les deux paniers signalés, anonymisés\n- 18 % des paniers de la semaine dernière mêlent des taux de TVA : tous étaient exposés\n\n```jarvis-card\n{"kind":"delivery","verdict":"**Corrigé** : les totaux correspondent aux factures au centime près.","items":[{"state":"ok","text":"Bug reproduit : 1 centime d’écart sur TVA mixte","proof":"test rouge"},{"state":"ok","text":"Arrondi par ligne, puis somme","proof":"42 tests verts"},{"state":"ok","text":"Exposition mesurée","proof":"18 % des paniers"},{"state":"wait","text":"Déploiement sur les marchés","proof":"NW-212"}],"commits":[{"repo":"storefront","sha":"4e1a9c2","title":"fix(basket): round VAT per line","state":"local"}]}\n```\n\n✅ Commit prêt ; NW-212 prend le déploiement.'), 'done']],
  ]

  const CARD = {
    kind: 'graph', header: L('Rollout', 'Déploiement'), question: L('How do we ship the rounding fix?', 'Comment livre-t-on le correctif d’arrondi ?'),
    options: [
      { label: L('Flag first, one market', 'Derrière un flag, un marché d’abord'), recommended: true, pros: L(['Undo in one click', 'Real baskets before the rest'], ['Annulable en un clic', 'De vrais paniers avant le reste']), cons: L(['Two days slower'], ['Deux jours de plus']), then: L('Open the other markets on Monday', 'Ouvrir les autres marchés lundi') },
      { label: L('All markets at once', 'Tous les marchés d’un coup'), pros: L(['Done today'], ['Fini aujourd’hui']), cons: L(['A bad cent hits every basket', 'Rollback is a deploy'], ['Un centime faux touche chaque panier', 'Revenir en arrière demande un déploiement']), then: L('Watch the refund rate for 48 h', 'Surveiller le taux de remboursement pendant 48 h') },
    ],
  }
  const flag = agent({ sid: SID.flag, label: 'NW-212', subject: 'northwind/checkout', state: 'waiting', since: ago(6),
    note: L('Ship the rounding fix behind a flag, or to every market at once?', 'Livrer le correctif d’arrondi derrière un flag, ou sur tous les marchés d’un coup ?'), asks: 'question',
    live: { now: { tool: 'mcp__bridge__show', what: L('Rollout of the rounding fix: flag first (recommended), or all markets', 'Déploiement du correctif d’arrondi : flag d’abord (recommandé), ou tous les marchés') }, gist: L('The fix is ready and proven on staging.', 'Le correctif est prêt et prouvé en staging.') },
    pending: { kind: 'card', id: 'card-1', at: ago(6), spec: CARD } })
  say(flag, L('Take NW-212: the rounding fix rollout.', 'Prends NW-212 : le déploiement du correctif d’arrondi.'), [
    T.tk('NW-212', L('NW-212 Rounding fix rollout · Ready · agent-ready', 'NW-212 Déploiement du correctif d’arrondi · Ready · agent-ready')),
    T.dt('4e1a9c2', L('storefront 4e1a9c2: on staging, not released', 'storefront 4e1a9c2 : en staging, pas encore releasé')),
    T.bash('npm run e2e -- checkout --env staging', '12 passed'),
    T.show(L('Rollout of the rounding fix: flag first (recommended), or all markets', 'Déploiement du correctif d’arrondi : flag d’abord (recommandé), ou tous les marchés')),
    L('The fix is ready and proven on staging: 42 tests green, the two reported baskets now match their invoices to the cent.\n\n- Rounding per line, then sum (`src/basket/tax.ts`)\n- Regression test with the two real baskets, anonymised\n\n```jarvis-card\n{"kind":"delivery","verdict":"**Ready**: the two reported baskets match their invoices to the cent.","items":[{"state":"ok","text":"Bug reproduced: 1 cent off on mixed VAT","proof":"test red"},{"state":"ok","text":"Round per line, then sum","proof":"42 tests green"},{"state":"ok","text":"Staging baskets match invoices","proof":"2/2"},{"state":"wait","text":"Rollout to the markets","proof":"your call"}],"commits":[{"repo":"storefront","sha":"4e1a9c2","title":"fix(basket): round VAT per line","state":"local"}]}\n```\n\n❓ One choice left: how to roll it out.', 'Le correctif est prêt et prouvé en staging : 42 tests verts, les deux paniers signalés correspondent maintenant à leur facture au centime près.\n\n- Arrondi par ligne, puis somme (`src/basket/tax.ts`)\n- Test de non-régression avec les deux vrais paniers, anonymisés\n\n```jarvis-card\n{"kind":"delivery","verdict":"**Prêt** : les deux paniers signalés correspondent à leur facture au centime près.","items":[{"state":"ok","text":"Bug reproduit : 1 centime d’écart sur TVA mixte","proof":"test rouge"},{"state":"ok","text":"Arrondi par ligne, puis somme","proof":"42 tests verts"},{"state":"ok","text":"Paniers de staging conformes aux factures","proof":"2/2"},{"state":"wait","text":"Déploiement sur les marchés","proof":"à toi de choisir"}],"commits":[{"repo":"storefront","sha":"4e1a9c2","title":"fix(basket): round VAT per line","state":"local"}]}\n```\n\n❓ Un seul choix reste : comment le déployer.'),
  ], 11, 6)

  // ---- northwind/search: two commits judged, waiting for the review ----
  const typo = agent({ sid: SID.typo, label: 'search-typo', subject: 'northwind/search', state: 'review', since: ago(35), note: L('2 commits to review', '2 commits à revoir'),
    live: { now: null, gist: L('Search forgives one typo on long words; exact matches still come first.', 'La recherche pardonne une faute de frappe sur les mots longs ; les correspondances exactes restent en tête.') } })
  say(typo, L('Customers search "bannana" and find nothing. Make the search forgive typos, without drowning exact matches.', 'Des clients cherchent « bannana » et ne trouvent rien. Rends la recherche tolérante aux fautes de frappe, sans noyer les correspondances exactes.'), [
    T.sql(L('searches with no result last month, top 200', 'recherches sans résultat le mois dernier, top 200'), L('200 rows · 61 % are one typo away from a product', '200 lignes · 61 % sont à une faute de frappe d’un produit')),
    T.read('src/search/match.ts'),
    T.edit('src/search/match.ts'), T.edit('src/search/match.test.ts'),
    T.bash('npx vitest run src/search', '64 passed'),
    T.bash('node scripts/replay-search.mjs --p95', 'p95 41 ms → 47 ms'),
    L('Search forgives one typo on words of 4 letters or more; exact matches still come first.\n\n- 18 of last month\'s 20 most frequent empty searches now find their product\n- Short words stay exact: "tea" no longer finds peas\n- p95 41 → 47 ms on the fixture\n\n👉 Two commits wait in the review: the judge asks you one question.', 'La recherche pardonne une faute de frappe sur les mots de 4 lettres ou plus ; les correspondances exactes restent en tête.\n\n- 18 des 20 recherches vides les plus fréquentes du mois dernier trouvent maintenant leur produit\n- Les mots courts restent exacts : « tea » ne trouve plus les petits pois\n- p95 41 → 47 ms sur le jeu de test\n\n👉 Deux commits attendent dans la revue : le juge te pose une question.'),
  ], 35, 31)

  // ---- northwind/incidents ----
  const incident = agent({ sid: SID.incident, label: 'incident-0412', subject: 'northwind/incidents', state: 'done', since: ago(22), stepClosed: true,
    note: L('Root cause found: the retry queue sent each webhook twice after the 14:02 deploy. ✅ Fix committed, test red then green.', 'Cause trouvée : la file de relance envoyait chaque webhook deux fois depuis le déploiement de 14:02. ✅ Correctif commité, test rouge puis vert.'),
    live: { now: null, gist: L('Root cause found: the retry queue sent each webhook twice after the 14:02 deploy.', 'Cause trouvée : la file de relance envoyait chaque webhook deux fois depuis le déploiement de 14:02.') } })
  say(incident, L('Alert: duplicate order webhooks since 14:00. Find the cause.', 'Alerte : webhooks de commande en double depuis 14:00. Trouve la cause.'), [
    T.dt('main', L('storefront 9c1e4b7 deployed 14:02', 'storefront 9c1e4b7 déployé à 14:02')),
    T.fmap('services/webhooks', L('enqueue → send → ack (ack after send)', 'enqueue → send → ack (ack après send)')),
    T.grep('ackAfterSend', '2 files'),
    T.edit('services/webhooks/worker.ts'), T.bash('npm test -- webhooks', '1 failed, then 27 passed'),
    T.kbNote('svc:webhooks.idempotency'),
    L('Root cause found: the retry queue sent each webhook twice after the 14:02 deploy.\n\n- The new worker acked after the send, not before: a slow partner timed out, the job ran again\n- Fix: idempotency key per order event, checked before sending\n- Test red then green; 312 duplicates since 14:02, all on one partner\n\n✅ Commit ready for review.', 'Cause trouvée : la file de relance envoyait chaque webhook deux fois depuis le déploiement de 14:02.\n\n- Le nouveau worker acquittait après l’envoi, pas avant : un partenaire lent dépassait le délai, le job repartait\n- Correctif : une clé d’idempotence par événement de commande, vérifiée avant l’envoi\n- Test rouge puis vert ; 312 doublons depuis 14:02, tous chez un seul partenaire\n\n✅ Commit prêt pour la revue.'),
  ], 41, 22)

  // ---- northwind/i18n ----
  const i18n = agent({ sid: SID.i18n, label: 'copy-de', subject: 'northwind/i18n', state: 'running', since: ago(4),
    note: L('Translating the 38 new checkout keys into German, Spanish and Italian.', 'Traduit les 38 nouvelles clés du checkout en allemand, espagnol et italien.'),
    live: { now: { tool: 'Edit', what: 'locales/checkout.de.json' }, gist: L('Terminology taken from the existing checkout keys.', 'Terminologie reprise des clés existantes du checkout.') } })
  say(i18n, L('Translate the 38 new checkout keys into every store language.', 'Traduis les 38 nouvelles clés du checkout dans toutes les langues de la boutique.'), [
    T.skill('translations'), T.read('locales/checkout.en.json', L('38 new keys', '38 nouvelles clés')), L('Terminology taken from the existing checkout keys: "basket", never "cart".', 'Terminologie reprise des clés existantes du checkout : « basket », jamais « cart ».'),
    T.edit('locales/checkout.de.json'),
  ], 4)
  i18n.script = [
    [9, ['tool', T.edit('locales/checkout.es.json')]],
    [11, ['tool', T.edit('locales/checkout.it.json')]],
    [8, ['tool', T.bash('npm run i18n:check', '38 keys × 6 languages · 0 missing · 0 placeholder mismatch')]],
    [6, ['done', L('38 new checkout keys in German, Spanish and Italian.\n\n- Terminology from the existing checkout keys ("Warenkorb", "cesta", "carrello")\n- `npm run i18n:check`: 0 missing, placeholders intact\n\n✅ Nothing waits on you.', '38 nouvelles clés du checkout en allemand, espagnol et italien.\n\n- Terminologie reprise des clés existantes du checkout (« Warenkorb », « cesta », « carrello »)\n- `npm run i18n:check` : aucune manquante, emplacements intacts\n\n✅ Rien ne t’attend.'), 'done']],
  ]

  // ---- studio ----
  const DECKS = ['animals', 'colours', 'fruit', 'weather', 'body', 'family', 'numbers', 'shapes']
  const audio = agent({ sid: SID.audio, label: 'flashcards-audio', subject: 'studio/flashcards', state: 'running', since: ago(9),
    note: L('Recording prompts for each card, one voice per deck.', 'Enregistre la voix de chaque carte, une voix par paquet.'),
    live: { now: { tool: 'mcp__playwright__browser_take_screenshot', what: 'localhost:5173/deck/animals' }, gist: L('Audio plays on tap, works offline.', 'Le son joue au toucher, même hors ligne.') } })
  say(audio, L('Each flashcard needs its word spoken on tap, offline too.', 'Chaque carte doit dire son mot quand on la touche, hors ligne aussi.'), [
    T.tk('flashcards-audio'), T.read('src/deck/Card.tsx'), T.edit('src/audio/play.ts'), L('Audio plays on tap, works offline: the clips are cached by the service worker.', 'Le son joue au toucher, même hors ligne : les clips sont mis en cache par le service worker.'),
    T.shot('localhost:5173/deck/animals'),
  ], 9)
  let deck = 0
  const audioLoop = () => {
    const d = DECKS[++deck % DECKS.length]
    return [
      [10, ['tool', T.bash(`npm run voice -- --deck ${d}`, L(`${12 + (deck % 5)} clips recorded`, `${12 + (deck % 5)} clips enregistrés`))]],
      [9, ['tool', T.edit(`decks/${d}.json`)]],
      [8, ['tool', T.shot(`localhost:5173/deck/${d}`)]],
      [6, ['text', L(`Deck "${d}" speaks: every card plays its word on tap, offline too.`, `Le paquet « ${d} » parle : chaque carte dit son mot au toucher, hors ligne aussi.`)]],
      [4, ['loop', audioLoop]],
    ]
  }
  audio.script = audioLoop()
  const essay = agent({ sid: SID.essay, label: 'essay-feedback', subject: 'studio/writing-desk', state: 'done', since: ago(48),
    note: L('Feedback cards are live: one strength, one question, one next step per draft. ✅', 'Les cartes de retour sont en ligne : une force, une question, une prochaine étape par brouillon. ✅'),
    live: { now: null, gist: L('Feedback cards are live: one strength, one question, one next step per draft.', 'Les cartes de retour sont en ligne : une force, une question, une prochaine étape par brouillon.') } })
  say(essay, L('Give each draft three feedback cards: one strength, one question, one next step.', 'Donne à chaque brouillon trois cartes de retour : une force, une question, une prochaine étape.'), [
    T.read('src/feedback/prompt.md'), T.edit('src/feedback/cards.tsx'), T.shot('localhost:3000/draft/12'),
    L('Feedback cards are live: one strength, one question, one next step per draft.\n\n✅ Nothing waits on you.', 'Les cartes de retour sont en ligne : une force, une question, une prochaine étape par brouillon.\n\n✅ Rien ne t’attend.'),
  ], 70, 48)

  // ---- jarvis ----
  const zoom = agent({ sid: SID.zoom, label: 'cerveau-zoom', subject: 'jarvis', state: 'running', since: ago(18),
    note: L('The selected agent now opens in the right panel without moving the graph.', 'L’agent sélectionné s’ouvre maintenant dans le panneau de droite sans bouger le graphe.'),
    live: { now: { tool: 'Read', what: 'boards/cerveau/board.js' }, gist: L('Nodes never move on click.', 'Les nœuds ne bougent plus au clic.') } })
  say(zoom, L('Clicking an agent should open its card on the right without moving the graph.', 'Cliquer un agent doit ouvrir sa carte à droite sans bouger le graphe.'), [
    T.smap('boards/cerveau/board.js', L('172 symbols · select(), relayout(), renderSides()', '172 symboles · select(), relayout(), renderSides()')), T.read('boards/cerveau/board.js'),
    L('select() calls relayout(): every click recomputes the targets, so the nodes glide. The card does not need it.', 'select() appelle relayout() : chaque clic recalcule les cibles, alors les nœuds glissent. La carte n’en a pas besoin.'),
  ], 18)
  zoom.script = [
    [6, ['tool', T.edit('boards/cerveau/board.js')]],
    [9, ['tool', T.bash('node --test boards/cerveau/tests/*.test.mjs', '31 passed')]],
    [8, ['tool', T.board('screenshot jarvis/cerveau --clicks 20', L('positions identical before and after 20 clicks', 'positions identiques avant et après 20 clics'))]],
    [7, ['done', L('Nodes never move on click: the card opens on the right, the map stays still.\n\n- `select()` no longer re-lays the graph out\n- 31 tests green; 20 clicks, every node at the same pixel\n\n👉 One commit in the review.', 'Les nœuds ne bougent plus au clic : la carte s’ouvre à droite, le graphe reste immobile.\n\n- `select()` ne recalcule plus la disposition du graphe\n- 31 tests verts ; 20 clics, chaque nœud au même pixel\n\n👉 Un commit dans la revue.'), 'review', () => addCommit(JARVIS_COMMIT(Date.now()))]],
  ]
  const perm = agent({ sid: SID.perm, label: 'mods-naming', subject: 'jarvis', state: 'waiting', since: ago(3), asks: 'permission',
    note: L('Allow `git mv boards/cockpit boards/archive/cockpit`?', 'Autoriser `git mv boards/cockpit boards/archive/cockpit` ?'),
    pending: { kind: 'permission', id: 'perm-1', tool: 'Bash', title: L('Allow Bash?', 'Autoriser Bash ?'), summary: 'git mv boards/cockpit boards/archive/cockpit' } })
  say(perm, L('The old cockpit board is replaced by the brain: archive it, keep its history.', 'L’ancien board cockpit est remplacé par le cerveau : archive-le, garde son historique.'), [
    T.grep('boards/cockpit', L('3 references, all in reports/', '3 références, toutes dans reports/')), T.read('boards/cockpit/README.md'),
    L('Nothing imports it any more: I move it under boards/archive/ with git mv, so its history follows.\n\n❓ The move needs your permission.', 'Plus rien ne l’importe : je le déplace sous boards/archive/ avec git mv, pour que son historique suive.\n\n❓ Le déplacement attend ta permission.'),
  ], 5, 3)

  // ---- floris ----
  const garden = agent({ sid: SID.garden, label: 'garden-plan', subject: 'floris/garden', state: 'done', since: ago(95),
    note: L('Sowing calendar ready for the four plots, frost dates included. ✅', 'Calendrier des semis prêt pour les quatre parcelles, dates de gel comprises. ✅'),
    live: { now: null, gist: L('Sowing calendar ready for the four plots, frost dates included.', 'Calendrier des semis prêt pour les quatre parcelles, dates de gel comprises.') } })
  say(garden, L('Plan the sowing for the four plots, frost dates included.', 'Planifie les semis des quatre parcelles, dates de gel comprises.'), [
    T.read('plots.md'), T.bash('node calendar.mjs --frost 2026', L('last frost Apr 14 · first frost Nov 2', 'dernière gelée le 14 avr. · première gelée le 2 nov.')),
    L('Sowing calendar ready for the four plots, frost dates included.\n\n✅ Nothing waits on you.', 'Calendrier des semis prêt pour les quatre parcelles, dates de gel comprises.\n\n✅ Rien ne t’attend.'),
  ], 110, 95)

  // the radar's worker (a system agent, launched by the service)
  let threads = 14
  const sorting = (n) => L(`Sorting ${n} Slack threads`, `Trie ${n} fils Slack`)
  const radarWorker = { sid: SID.radar, since: ago(2), note: sorting(threads), state: 'running' }

  // ---- tickets of the piles ---- (what a ticket lacks, worded as the real pile says it: boards/sujet/pile.mjs)
  const ENTRY = L('entry point', 'point d\'entrée'), DONE = L('done criterion', 'critère de fin')
  const PILES = {
    'northwind/checkout': {
      ready: [['NW-219', L('Refund email copy', 'Texte de l’e-mail de remboursement'), L('Repo: storefront. Entry: `emails/refund.mjml`.\n\nThe refund email says when the money lands, per payment method.\n\nDone: snapshot test + capture of the email in three languages.', 'Repo : storefront. Entrée : `emails/refund.mjml`.\n\nL’e-mail de remboursement dit quand l’argent arrive, selon le moyen de paiement.\n\nFini quand : test de snapshot + capture de l’e-mail en trois langues.')]],
      refine: [['NW-221', L('Saved baskets', 'Paniers enregistrés'), L('Customers want to keep a basket for next week.', 'Les clients veulent garder un panier pour la semaine suivante.'), [ENTRY, DONE]],
        ['NW-224', L('Express checkout for repeat buyers', 'Checkout express pour les clients fidèles'), L('One tap for the last basket, same address and card.', 'Un geste pour reprendre le dernier panier, même adresse, même carte.'), ['repo']]],
      blocked: [['NW-225', L('Open the Italian market', 'Ouvrir le marché italien'), L('Waits for the rounding fix to be live everywhere.', 'Attend que le correctif d’arrondi soit en ligne partout.'), [], ['NW-212']]],
      running: [['NW-212', L('Rounding fix rollout', 'Déploiement du correctif d’arrondi'), L('Totals off by one cent on mixed VAT baskets.', 'Totaux faux d’un centime sur les paniers à TVA mixte.'), [], [], SID.flag]],
    },
    'northwind/search': {
      ready: [['NW-230', L('Search suggestions as you type', 'Suggestions de recherche à la frappe'), L('Repo: storefront. Entry: `src/search/suggest.ts`.\n\nShow 5 products after 2 letters, typo-tolerant like the search.\n\nDone: e2e test on the header search + p95 under 60 ms.', 'Repo : storefront. Entrée : `src/search/suggest.ts`.\n\nMontrer 5 produits dès 2 lettres, tolérant aux fautes comme la recherche.\n\nFini quand : test e2e sur la recherche de l’en-tête + p95 sous 60 ms.')]],
      refine: [['search-synonyms', L('Synonyms per market', 'Synonymes par marché'), L('"Courgette" and "zucchini" should find the same product.', '« Courgette » et « zucchini » doivent trouver le même produit.'), [DONE]]],
      blocked: [], running: [],
    },
    'studio/flashcards': {
      ready: [['streaks', L('Daily streaks', 'Séries quotidiennes'), L('Repo: flashcards. Entry: `src/progress/streak.ts`.\n\nA flame per day a child plays 5 cards; it never shames a missed day.\n\nDone: unit tests + capture of the home screen.', 'Repo : flashcards. Entrée : `src/progress/streak.ts`.\n\nUne flamme par jour où l’enfant joue 5 cartes ; un jour manqué n’est jamais reproché.\n\nFini quand : tests unitaires + capture de l’écran d’accueil.')]],
      refine: [['cards-print', L('Printable decks', 'Paquets à imprimer'), L('Parents want to print a deck as cards.', 'Les parents veulent imprimer un paquet en cartes.'), [ENTRY]]],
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
  const toReviewNote = (n) => L(`${n} commit${n > 1 ? 's' : ''} to review`, `${n} commit${n > 1 ? 's' : ''} à revoir`)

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
      if (state === 'review') a.note = toReviewNote(toReview(a.sid))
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
      note: L('CI red on main: two snapshot tests broken by the date library bump.', 'CI rouge sur main : deux tests de snapshot cassés par la montée de version de la bibliothèque de dates.'), live: { now: null, gist: '' } })
    a.turns.push({ role: 'user', text: L('CI is red on storefront main (run 841): two snapshot tests fail since the date library major bump. Fix it or tell me why not.', 'La CI est rouge sur main de storefront (run 841) : deux tests de snapshot échouent depuis la montée de version majeure de la bibliothèque de dates. Corrige-la ou dis-moi pourquoi pas.'), at: Date.now(), uuid: `${a.sid}-u0` })
    a.turns.push({ role: 'assistant', at: Date.now() + 800, done: false, blocks: [] })
    a.script = [
      [1, ['text', L('I read the failing run first, then the changelog of the major bump.', 'Je lis d’abord le run en échec, puis le changelog de la version majeure.')]],
      [4, ['tool', T.bash('gh run view 841 --log-failed', '2 snapshots differ: "Oct 29" became "29 Oct"')]],
      [7, ['tool', T.kb(L('date format storefront', 'format de date storefront'), L('ui:dates — receipts and emails use the store locale, never the browser', 'ui:dates — reçus et e-mails suivent la locale de la boutique, jamais celle du navigateur'))]],
      [6, ['tool', T.edit('src/format/date.ts')]],
      [8, ['tool', T.bash('npm test', '412 passed')]],
      [5, ['done', L('CI green again: the bump changed the default locale of the date library, the store now passes its own.\n\n- `src/format/date.ts`: locale from the store, as the receipts already do\n- 412 tests green, snapshots unchanged\n\n👉 One commit in the review; the dependency bump can merge after it.', 'CI de nouveau verte : la montée de version avait changé la locale par défaut de la bibliothèque de dates, la boutique passe maintenant la sienne.\n\n- `src/format/date.ts` : locale prise de la boutique, comme le font déjà les reçus\n- 412 tests verts, snapshots inchangés\n\n👉 Un commit dans la revue ; la montée de version pourra être fusionnée après lui.'), 'review', () => { addCommit(CI_COMMIT(Date.now())); ktloInbox = false }]],
    ]
    a.nextAt = Date.now() + 1200
    ev('agents.started', `agent:${a.sid}`, 'agents.started')
    W.toasts.push([L('A trigger fired: CI red on main → an agent was launched in northwind/incidents.', 'Un déclencheur est parti : CI rouge sur main → un agent a été lancé dans northwind/incidents.'), 'warning'])
  }
  const CI_COMMIT = (t) => ({
    repo: 'storefront', sha: 'e5d3b1a907', full: 'e5d3b1a9077c5e3a1f9d7b5c3e1a9f7d5b3c1e9a', message: 'fix(format): dates follow the store locale', body: '', at: new Date(t).toISOString(),
    session: SID.ci, level: 'skim', summary: L('Dates are formatted with the store locale instead of the library default, which the major bump changed.', 'Les dates sont formatées avec la locale de la boutique au lieu de celle par défaut de la bibliothèque, que la version majeure a changée.'),
    whyLevel: L('One function, the same rule the receipts already follow; snapshots prove the output did not move.', 'Une fonction, la même règle que suivent déjà les reçus ; les snapshots prouvent que la sortie n’a pas bougé.'), reasons: [], demanded: [], unproven: [], rounds: 1,
    proofList: [{ kind: 'test', label: L('npm test: 412 passed', 'npm test : 412 réussis'), run: false, ok: true, captured: false, text: '', tail: '', img: null }, { kind: 'lint', label: L('eslint + tsc: clean', 'eslint + tsc : propre'), run: false, ok: true, captured: false, text: '', tail: '', img: null }],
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
    if (now > radarAt) { threads = 6 + ((threads * 7) % 13); radarWorker.note = sorting(threads); radarWorker.since = now; radarAt = now + 35 * S; ev('agents.started', `agent:${SID.radar}`, 'radar worker') }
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
    node({ id: 'core', kind: 'core', label: 'jarvisd', note: L('The daemon above the agents: state, commands, triggers.', 'Le démon au-dessus des agents : état, commandes, déclencheurs.'), modules: MODULES.map(([label, does]) => ({ label, does })) })
    for (const s of SPACES) { node({ id: `space:${s}`, kind: 'space', label: s, space: s }); link('core', `space:${s}`) }
    const subjState = {}
    for (const [key, label, heat, note] of SUBJECTS) {
      const space = key.includes('/') ? key.split('/')[0] : key
      node({ id: `subject:${key}`, kind: 'subject', label, space, state: 'idle', changed: t0 - heat * 3 * H, note, heat,
        board: { id: `jarvis/sujet?subject=${encodeURIComponent(key)}`, url: `../sujet/index.html?subject=${encodeURIComponent(key)}`, title: L('Subject', 'Sujet') },
        ...(key === 'northwind/checkout' ? { brief: { pistes: [flag.state === 'waiting' ? L('Decide the rollout of the rounding fix (NW-212 asks).', 'Trancher le déploiement du correctif d’arrondi (NW-212 demande).') : L('Watch the refund rate on the first market (NW-212).', 'Surveiller le taux de remboursement sur le premier marché (NW-212).'), L('Launch NW-219 refund email copy.', 'Lancer NW-219, le texte de l’e-mail de remboursement.'), L('Refine NW-221 saved baskets: entry point missing.', 'Raffiner NW-221, les paniers enregistrés : point d’entrée manquant.')], stale: false, changes: [], since: t0 - 5 * H, rewrittenAt: null } } : {}) })
      link(`space:${space}`, `subject:${key}`)
    }
    node({ id: 'rule:northwind/ci-red', kind: 'rule', label: 'ci-red', space: 'northwind', note: 'radar.item.raised → launch {"source":"ci"}', counted: true, calls: { total: ciCalls, last: ciFired ? now : t0 - 2 * H, d30: ciCalls } })
    link('space:northwind', 'rule:northwind/ci-red')
    node({ id: 'rule:studio/review-ready', kind: 'rule', label: 'review-ready', space: 'studio', note: 'pr.opened → launch {"skill":"retro"}', counted: true, calls: { total: 3, last: t0 - 20 * H, d30: 3 } })
    link('space:studio', 'rule:studio/review-ready')

    node({ kind: 'organ', id: 'organ:memoire', label: 'memory', note: L(`${312 + W.notes.length} notes · 41 facts · 58 schemas`, `${312 + W.notes.length} notes · 41 faits · 58 schémas`), path: 'knowledge', state: 'idle', updated: W.notes.at(-1)?.at ?? t0 - 40 * MIN, today: 6 + W.notes.length,
      recent: [...W.notes.map((n) => n.row).reverse(),
        { kind: 'note', key: 'pg:shop/orders.status', text: L('An order goes PAID → PICKING → SHIPPED; CANCELLED only before PICKING.', 'Une commande passe PAID → PICKING → SHIPPED ; CANCELLED seulement avant PICKING.'), source: 'code:storefront/orders/status.ts', date: '2026-10-28' },
        { kind: 'fait', key: 'pg:shop/baskets', text: L('Share of baskets with mixed VAT rates last week → 18 %.', 'Part des paniers à taux de TVA mixtes la semaine dernière → 18 %.'), source: 'query', date: '2026-10-28' }].slice(0, 4) })
    const RADAR = L('Serves the deck panel, sorts Slack and meetings with Haiku.', 'Sert le panneau du deck, trie Slack et les réunions avec Haiku.')
    node({ kind: 'organ', id: 'organ:radar', label: 'radar', note: RADAR,
      services: [{ id: 'radar', label: 'radar', how: 'Hammerspoon', does: RADAR, state: 'running', up: true, since: t0 - 6 * H, every: null, lastRun: null, pid: 101 }], state: 'running', items: [] })
    node({ kind: 'organ', id: 'organ:hush', label: 'hush', note: L('Mic and calls: mute, dictation, transcript, meeting register.', 'Micro et appels : couper, dictée, transcription, registre de réunion.'),
      services: [
        { id: 'hush', label: 'hush', how: 'launchd', does: L('Listens to calls: transcript, dictation.', 'Écoute les appels : transcription, dictée.'), state: 'idle', up: true, since: t0 - 6 * H, every: null, lastRun: null, pid: 102 },
        { id: 'meeting', label: 'meeting', how: 'Hammerspoon', does: L('Keeps the live register of calls, with Haiku.', 'Tient le registre en direct des appels, avec Haiku.'), state: 'idle', up: true, since: t0 - 6 * H, every: null, lastRun: null, pid: 103 },
      ], state: 'idle', lastDictation: t0 - 25 * MIN,
      dictations: [{ at: t0 - 25 * MIN, app: L('Brain', 'Cerveau'), text: L('Ship it behind the flag first, then open the next market on Monday.', 'Livre-le d’abord derrière le flag, puis ouvre le marché suivant lundi.') }] })
    const KTLO = L('Recurring upkeep: one pass every 15 min, one agent per task due.', 'Maintenance récurrente : un passage toutes les 15 min, un agent par tâche due.')
    node({ kind: 'organ', id: 'organ:ktlo', label: 'ktlo', note: KTLO,
      services: [{ id: 'ktlo', label: 'ktlo', how: 'launchd', does: KTLO, state: 'idle', up: true, since: null, every: 900, lastRun: t0 - 7 * MIN, pid: null }],
      state: ktloInbox ? 'waiting' : 'idle', every: 900, lastRun: t0 - 7 * MIN,
      inbox: ktloInbox ? [{ title: L('Red dependency bumps', 'Montées de version en rouge'), detail: L('storefront#841: the date library major bump breaks two snapshot tests.', 'storefront#841 : la version majeure de la bibliothèque de dates casse deux tests de snapshot.'), url: 'https://example.com/storefront/pull/841', task: 'deps-red', kind: 'agent' }] : [], waiting: ktloInbox ? 1 : 0 })
    node({ kind: 'organ', id: 'organ:acces', label: L('access', 'accès'), note: L('Access to staging and prod (VPN, cloud CLI, SSO): redo when they drop.', 'Accès au staging et à la prod (VPN, CLI cloud, SSO) : à refaire quand ils tombent.'), state: 'idle' })
    const pendingReview = [...reviewState.values()].filter((s) => s === 'à revoir').length
    node({ id: 'board:review', kind: 'board', label: 'review', note: L('Judges every agent commit; you validate, it pushes.', 'Juge chaque commit d’agent ; tu valides, il pousse.'), board: { id: 'jarvis/review', url: '../review/index.html', title: L('Commit review', 'Revue des commits') }, state: pendingReview ? 'review' : 'idle', count: pendingReview })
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
      node({ id: `agent:${a.sid}`, kind: 'agent', label: a.label, session: a.label, space, parent, state, since: a.since, note: state === 'review' ? toReviewNote(toReview(a.sid)) : a.note, agentKind: a.kind,
        ...(a.asks ? { asks: a.asks } : {}), ...(a.live ? { live: a.live } : {}),
        ...(state === 'review' ? { board: { id: `jarvis/review?session=${a.sid}`, url: `../review/index.html?session=${a.sid}`, title: L('Commit review', 'Revue des commits') } } : {}) })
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
        : a.state === 'done' && !toReview(a.sid) ? [{ id: `e:${a.sid}`, kind: a.stepClosed ? 'etape' : 'fini', sid: a.sid, title: L(`${a.label}: turn over`, `${a.label} a fini`), detail: lastText(a), since: a.since }] : []),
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
  function act(name, p = {}) {
    const a = p.sid ? W.agents.get(p.sid) : null
    const done = (output) => ({ ok: true, output })
    switch (name) {
      case 'bridgeCard': {
        if (!a?.pending) return done('')
        let v = null
        try { v = JSON.parse(p.value) } catch {}
        const choice = typeof v === 'string' ? v : v?.label ?? v?.option ?? (v && typeof v === 'object' ? Object.values(v).find((x) => typeof x === 'string') : null) ?? CARD.options[0].label
        // the first option (both languages say "flag" in it)
        const first = /flag/i.test(choice)
        resume(a, choice, first ? [
          [1, ['text', L('Behind a flag, then: one market first, the others on Monday.', 'Derrière un flag, donc : un marché d’abord, les autres lundi.')]],
          [4, ['tool', T.edit('src/flags.ts', L('flag rounding-per-line: on for one market', 'flag rounding-per-line : actif sur un marché'))]],
          [7, ['tool', T.bash('npm test', '43 passed')]],
          [6, ['tool', T.dt('4e1a9c2', L('storefront 4e1a9c2: releasable', 'storefront 4e1a9c2 : releasable'))]],
          [5, ['done', L('Rollout ready: the fix ships behind `rounding-per-line`, on for one market.\n\n- Flag on for one market, off elsewhere: undo in one click\n- 43 tests green; the refund rate is watched for 48 h\n\n👉 The other markets open on Monday, when the flag has held.', 'Déploiement prêt : le correctif part derrière `rounding-per-line`, actif sur un marché.\n\n- Flag actif sur un marché, coupé ailleurs : annulable en un clic\n- 43 tests verts ; le taux de remboursement est surveillé pendant 48 h\n\n👉 Les autres marchés ouvrent lundi, si le flag a tenu.'), 'done']],
        ] : [
          [1, ['text', L('All markets at once: I watch the refund rate for 48 h after the release.', 'Tous les marchés d’un coup : je surveille le taux de remboursement pendant 48 h après la mise en ligne.')]],
          [5, ['tool', T.bash('npm test', '42 passed')]],
          [6, ['tool', T.dt('4e1a9c2', L('storefront 4e1a9c2: releasable', 'storefront 4e1a9c2 : releasable'))]],
          [5, ['done', L('Released to every market.\n\n- 42 tests green\n- Refund rate watched for 48 h; a rollback is a deploy\n\n✅ Nothing waits on you.', 'En ligne sur tous les marchés.\n\n- 42 tests verts\n- Taux de remboursement surveillé pendant 48 h ; revenir en arrière demande un déploiement\n\n✅ Rien ne t’attend.'), 'done']],
        ])
        return done(L('In the real Jarvis, your choice goes back to the agent as the answer of its card, and it carries on.', 'Dans le vrai Jarvis, ton choix repart à l’agent comme réponse à sa carte, et il continue.'))
      }
      case 'bridgeAnswer': case 'answerChoice': case 'answerText': case 'answerAll': {
        if (a) resume(a, p.choice ?? p.text ?? L('Answered.', 'Répondu.'), [[2, ['done', L('Noted, carrying on with your answer.\n\n✅ Nothing waits on you.', 'Noté, je continue avec ta réponse.\n\n✅ Rien ne t’attend.'), 'done']]])
        return done(L("In the real Jarvis, the answer is typed into the agent's session.", 'Dans le vrai Jarvis, la réponse est tapée dans la session de l’agent.'))
      }
      case 'bridgeAllow': case 'bridgeDeny': {
        if (!a?.pending) return done('')
        const allow = name === 'bridgeAllow'
        a.turns.push({ role: 'assistant', at: Date.now(), done: false, blocks: [{ type: 'tool', id: `toolu_mv_${Date.now()}`, name: 'Bash', summary: 'git mv boards/cockpit boards/archive/cockpit',
          input: { command: 'git mv boards/cockpit boards/archive/cockpit' }, result: allow ? 'renamed boards/cockpit → boards/archive/cockpit' : L('denied by you', 'refusé par toi'), done: true }] })
        a.pending = null; a.asks = null; a.state = 'running'; a.since = Date.now()
        a.script = allow ? [
          [3, ['tool', T.edit('boards/archive/README.md')]],
          [6, ['tool', T.bash('node --test tools/board-cli/*.test.mjs', '18 passed')]],
          [5, ['done', L('Archived: `boards/archive/cockpit`, its history kept by git mv.\n\n✅ Nothing waits on you.', 'Archivé : `boards/archive/cockpit`, son historique gardé par git mv.\n\n✅ Rien ne t’attend.'), 'done']],
        ] : [[3, ['done', L('Left in place: nothing moved.\n\n❓ Tell me where it should go instead.', 'Laissé en place : rien n’a bougé.\n\n❓ Dis-moi plutôt où il doit aller.'), 'done']]]
        a.nextAt = Date.now() + 2500
        ev('agents.status.changed', `agent:${a.sid}`, `${a.label} waiting → busy`)
        touch(a)
        return done(allow ? L('In the real Jarvis, the tool call runs again with your permission.', 'Dans le vrai Jarvis, l’appel d’outil repart avec ta permission.')
          : L('In the real Jarvis, the tool call runs again with your refusal.', 'Dans le vrai Jarvis, l’appel d’outil repart avec ton refus.'))
      }
      case 'bridgeSend': case 'reply': {
        if (a && p.text) {
          if (a.state === 'running') { turnOf(a).blocks.push({ type: 'text', text: L(`↳ queued from you: “${p.text}”`, `↳ mis en file par toi : « ${p.text} »`), done: true, key: `q:${Date.now()}` }); touch(a) }
          else resume(a, p.text, [[2, ['text', L('Taking it into account.', 'J’en tiens compte.')]], [5, ['done', L(`Done as you asked: “${p.text}”.\n\n(Demo: no model runs here; in the real Jarvis your message reaches the agent's session.)`, `Fait comme demandé : « ${p.text} ».\n\n(Démo : aucun modèle ne tourne ici ; dans le vrai Jarvis, ton message arrive dans la session de l’agent.)`), 'done']]])
        }
        return done(L("In the real Jarvis, the message goes into the agent's session (queued while a turn runs).", 'Dans le vrai Jarvis, le message entre dans la session de l’agent (mis en file pendant qu’un tour est en cours).'))
      }
      case 'bridgeInterrupt': case 'stop': {
        if (a) {
          const t = turnOf(a)
          if (name === 'stop') { a.gone = true; W.closed.push({ sid: a.sid, name: a.label, endedAt: Date.now(), subject: a.subject }); ev('agents.finished', `subject:${a.subject}`, 'agents.stopped') }
          else { a.script = []; if (t && !t.done) { t.done = true; t.ms = Date.now() - t.at; t.blocks.push({ type: 'text', text: L('Interrupted.', 'Interrompu.'), done: true, key: `i:${Date.now()}` }) } a.state = 'done'; a.since = Date.now(); a.note = L('Interrupted.', 'Interrompu.') }
          touch(a); W.dirty.add('brain')
        }
        return done(name === 'stop' ? L('In the real Jarvis, this stops the agent.', 'Dans le vrai Jarvis, cela arrête l’agent.') : L('In the real Jarvis, this interrupts the turn.', 'Dans le vrai Jarvis, cela interrompt le tour.'))
      }
      case 'close': case 'closeDone': {
        if (a) { a.gone = true; W.closed.push({ sid: a.sid, name: a.label, endedAt: Date.now(), subject: a.subject }); touch(a); W.dirty.add(`sujet:${a.subject}`) }
        return done(name === 'closeDone'
          ? L("In the real Jarvis, the session closes and its ticket goes to Done; jarvisd refuses while the subject's state is not committed.", 'Dans le vrai Jarvis, la session se ferme et son ticket passe à Done ; jarvisd refuse tant que l’état du sujet n’est pas commité.')
          : L("In the real Jarvis, the session closes; jarvisd refuses while the subject's state is not committed.", 'Dans le vrai Jarvis, la session se ferme ; jarvisd refuse tant que l’état du sujet n’est pas commité.'))
      }
      case 'reopen': {
        const c = W.closed.find((x) => x.sid === p.sid)
        if (c && W.agents.has(c.sid)) { W.agents.get(c.sid).gone = false; W.closed = W.closed.filter((x) => x !== c); touch(W.agents.get(c.sid)) }
        return done(L('In the real Jarvis, the closed session is resumed in a new terminal tab.', 'Dans le vrai Jarvis, la session close reprend dans un nouvel onglet de terminal.'))
      }
      case 'rename': {
        if (a && p.name) { a.label = p.name; touch(a) }
        return done(L('In the real Jarvis, the name goes to the terminal tab and the Claude session too.', 'Dans le vrai Jarvis, le nom va aussi à l’onglet du terminal et à la session Claude.'))
      }
      case 'launch': {
        const subject = p.subject ?? 'northwind/adhoc'
        const pileOf = PILES[subject]
        const id = Object.values(pileOf ?? {}).flat().map((r) => r[0]).find((x) => String(p.prompt ?? '').startsWith(x))
        if (/^(Sort the subject|Trie la pile du sujet)/.test(p.prompt ?? '')) return done(L('In the real Jarvis, an agent reads each ticket and labels the ones ready for an agent.', 'Dans le vrai Jarvis, un agent lit chaque ticket et pose le label sur ceux qui sont prêts pour un agent.'))
        if (id) launched.add(id)
        const label = id ?? (String(p.prompt ?? 'adhoc').split(/\s+/).slice(0, 3).join('-').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 22) || 'agent')
        const sid = newSid()
        const na = agent({ sid, label, subject, state: 'running', since: Date.now(), note: L('Starting…', 'Démarrage…'), live: { now: null, gist: '' } })
        const ticket = id ? Object.values(pileOf).flat().find((r) => r[0] === id) : null
        na.turns.push({ role: 'user', text: p.prompt ?? '', at: Date.now(), uuid: `${sid}-u0` })
        na.turns.push({ role: 'assistant', at: Date.now() + 800, done: false, blocks: [] })
        na.script = [
          [1, ['text', ticket ? L(`I take ${id}: ${ticket[1].toLowerCase()}. I read the ticket and the code it points to first.`, `Je prends ${id} : ${ticket[1].toLowerCase()}. Je lis d’abord le ticket et le code qu’il désigne.`)
            : L('I read the subject first, then the code it points to.', 'Je lis d’abord le sujet, puis le code qu’il désigne.')]],
          [3, ['tool', ticket ? T.tk(id, `${id} ${ticket[1]} · In Progress`) : T.kb(subject, L('subject notes loaded', 'notes du sujet chargées'))]],
          [6, ['tool', T.smap(ticket?.[2].match(/`([^`]+)`/)?.[1] ?? 'src/', L('9 symbols', '9 symboles'))]],
          [7, ['tool', T.edit(ticket?.[2].match(/`([^`]+)`/)?.[1] ?? 'src/index.ts')]],
          [8, ['tool', T.bash('npm test', 'all green')]],
          [5, ['done', L(`${ticket ? ticket[1] : 'Done'}: implemented and tested.\n\n(Demo: this agent is scripted; in the real Jarvis a Claude Code session runs on the ticket, in its own terminal tab, and its commit goes to the review.)\n\n✅ Nothing waits on you.`,
            `${ticket ? ticket[1] : 'Fait'} : implémenté et testé.\n\n(Démo : cet agent est scripté ; dans le vrai Jarvis, une session Claude Code travaille sur le ticket, dans son propre onglet de terminal, et son commit part à la revue.)\n\n✅ Rien ne t’attend.`), 'done']],
        ]
        na.nextAt = Date.now() + 1500
        ev('agents.started', `agent:${sid}`, 'agents.started')
        W.dirty.add(`pile:${subject}`); W.dirty.add(`sujet:${subject}`)
        return done(L(`In the real Jarvis, this starts a Claude Code session on ${id ?? 'your instruction'}, in the subject's folder, in a new terminal tab.`, `Dans le vrai Jarvis, cela démarre une session Claude Code sur ${id ?? 'ton instruction'}, dans le dossier du sujet, dans un nouvel onglet de terminal.`))
      }
      case 'validate': {
        const k = `${p.repo}:${p.sha}`
        if (commits[k]) {
          reviewState.set(k, 'gone')
          for (const c of Object.values(commits)) if (c.blockedBy && k.endsWith(c.blockedBy)) { c.canValidate = true; c.blockedBy = '' }
          const s = commits[k].session, ag = W.agents.get(s)
          if (ag) { ag.note = toReview(s) ? toReviewNote(toReview(s)) : L('Commits validated and pushed.', 'Commits validés et poussés.'); if (!toReview(s)) { ag.state = 'done'; ag.since = Date.now() } touch(ag) }
          W.dirty.add('queue'); W.dirty.add('brain')
        }
        return done(L(`Demo: nothing is pushed. In the real Jarvis, this pushes the commit (and the ones it carries) to ${p.repo}.`, `Démo : rien n’est poussé. Dans le vrai Jarvis, cela pousse le commit (et ceux qu’il emporte) vers ${p.repo}.`))
      }
      case 'rework': {
        const k = `${p.repo}:${p.sha}`
        if (commits[k]) {
          reviewState.set(k, 'gone')
          const s = commits[k].session, ag = W.agents.get(s)
          if (ag) resume(ag, L(`Review: ${p.comment}`, `Revue : ${p.comment}`), [[2, ['text', L('Taking the review into account.', 'Je tiens compte de la revue.')]], [6, ['tool', T.edit(commits[k].files[0].path)]], [7, ['tool', T.bash('npm test', 'all green')]],
            [5, ['done', L('Reworked as asked; the new commit goes back to the judge first.\n\n(Demo: scripted; in the real Jarvis your comment reaches the agent\'s session.)', 'Repris comme demandé ; le nouveau commit repasse d’abord par le juge.\n\n(Démo : scripté ; dans le vrai Jarvis, ton commentaire arrive dans la session de l’agent.)'), 'done']]])
          W.dirty.add('queue'); W.dirty.add('brain')
        }
        return done(L("Demo: in the real Jarvis, your comment goes to the agent's session and the commit leaves the queue until it is fixed.", 'Démo : dans le vrai Jarvis, ton commentaire part à la session de l’agent et le commit quitte la file jusqu’à sa correction.'))
      }
      case 'approve': case 'reject': case 'drop': {
        const l = lessons.find((x) => x.id === p.id)
        if (l) { l.status = name === 'approve' ? 'active' : name === 'drop' ? 'dropped' : 'rejected'; if (name === 'approve') l.approvedAt = new Date().toISOString(); W.dirty.add('lessons') }
        return done(name === 'approve' ? L("In the real Jarvis, the lesson enters the judge's instructions.", 'Dans le vrai Jarvis, la leçon entre dans les instructions du juge.')
          : L('In the real Jarvis, the lesson leaves them.', 'Dans le vrai Jarvis, la leçon sort des instructions du juge.'))
      }
      case 'learn': return done(L("In the real Jarvis, an agent reads the commits where the judge's level was wrong and proposes lessons, replayed on past reviews first.", 'Dans le vrai Jarvis, un agent lit les commits où le juge s’est trompé de niveau et propose des leçons, rejouées d’abord sur les revues passées.'))
      case 'openIdea': case 'openFile': return done(L('In the real Jarvis, this opens the commit in the IDE.', 'Dans le vrai Jarvis, cela ouvre le commit dans l’IDE.'))
      case 'openProof': return done(L('The proofs are on this page.', 'Les preuves sont sur cette page.'))
      case 'focus': case 'cmux': return done(L("In the real Jarvis, this brings the agent's terminal tab to the front.", 'Dans le vrai Jarvis, cela met au premier plan l’onglet de terminal de l’agent.'))
      case 'kbSearch': return done(L('In the real Jarvis, this searches the knowledge notes the agents wrote.', 'Dans le vrai Jarvis, cela cherche dans les notes de connaissance écrites par les agents.'))
      case 'radarBrief': return done(L('In the real Jarvis, the radar writes a brief of the next meeting.', 'Dans le vrai Jarvis, le radar rédige un brief de la prochaine réunion.'))
      case 'hushToggle': return done(L('In the real Jarvis, this mutes or unmutes the mic of the call.', 'Dans le vrai Jarvis, cela coupe ou rouvre le micro de l’appel.'))
      case 'hushShare': return done(L('In the real Jarvis, this shares the centre of the screen in the call.', 'Dans le vrai Jarvis, cela partage le centre de l’écran dans l’appel.'))
      case 'ktloTick': return done(L('In the real Jarvis, KTLO runs a pass: each task due is checked by a script, an agent wakes only on a new fact.', 'Dans le vrai Jarvis, KTLO fait un passage : chaque tâche due est vérifiée par un script, un agent ne se réveille que sur un fait nouveau.'))
      case 'ideaAdd': case 'ideaLaunch': case 'ideaDrop': return done(L('In the real Jarvis, the draft is kept for later in the subject.', 'Dans le vrai Jarvis, le brouillon est gardé pour plus tard dans le sujet.'))
      case 'ticketOpen': return done(L('In the real Jarvis, this opens the ticket.', 'Dans le vrai Jarvis, cela ouvre le ticket.'))
      default: return done(L(`In the real Jarvis, this runs “${name}”.`, `Dans le vrai Jarvis, cela lance « ${name} ».`))
    }
  }

  // kb notes the agents write show up in the memory
  const noteHook = (a, s) => {
    if (s[0] === 'tool' && s[1][4] === 'tool:kb' && /^kb note/.test(s[1][1])) {
      W.notes.push({ at: Date.now(), row: { kind: 'note', key: s[1][1].replace('kb note ', ''), text: s[1][3].replace(/^(noted: |noté : )/, ''), source: `agent:${a.label}`, date: new Date().toISOString().slice(0, 10) } })
      W.dirty.add('brain')
    }
  }

  return { source, act, tick, topic, toasts: W.toasts, t0 }
}
