#!/usr/bin/env node
// Writes public/demos/jarvis/{kit,cerveau,sujet,review}: a static snapshot of the real Jarvis boards (the brain, the
// subject board, the commit review), read from the jarvis repo. The page code is kept as is, minus its comments, with:
// imports made relative, the UI strings in English (english.mjs), the demo's fictional spaces and colours, and a few
// links pointed at the snapshot. The data layer (hub, websocket, CLIs) is replaced in the browser by ../demo/shim.js,
// fed by the fictional world of ../demo/world.js. Nothing is written in the jarvis repo.
//
//   node src/app/demos/jarvis/_snapshot/snapshot.mjs        (JARVIS_DIR defaults to ~/spaces/jarvis)
//
// It fails when the output names something real (LEAK), and lists the French strings still left.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { homedir } from 'node:os'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
import { SUB, LIT, POST } from './english.mjs'

const HERE = dirname(fileURLToPath(import.meta.url))
const SITE = join(HERE, '../../../../..')
const OUT = join(SITE, 'public/demos/jarvis')
const JARVIS = process.env.JARVIS_DIR || join(homedir(), 'spaces/jarvis')
const acorn = createRequire(join(SITE, 'package.json'))('acorn')

const FILES = {
  'kit/kit.js': 'tools/board-cli/kit/kit.js', 'kit/paste.js': 'tools/board-cli/kit/paste.js',
  'kit/kit.css': 'tools/board-cli/kit/kit.css', 'kit/jarvis.css': 'tools/board-cli/kit/jarvis.css',
  ...Object.fromEntries(['board', 'cards', 'evening', 'icon', 'marks', 'palette', 'pilot', 'roster', 'turn'].map((f) => [`cerveau/${f}.js`, `boards/cerveau/${f}.js`])),
  'sujet/board.js': 'boards/sujet/board.js', 'sujet/view.js': 'boards/sujet/view.js',
  'review/board.js': 'boards/review/board.js',
}
// the graph's sector order (the palette keeps 'ailleurs', the page's fallback colour for a node without a space)
const SPACES = ['jarvis', 'northwind', 'studio', 'floris']
const SPACE_COLORS = {
  dark: { jarvis: '#5b8cff', northwind: '#f062d0', studio: '#a78bfa', floris: '#3ddc97', ailleurs: '#8a8f98' },
  light: { jarvis: '#2f63d8', northwind: '#d4249f', studio: '#7653d1', floris: '#0f9a62', ailleurs: '#6f747c' },
}
// what must never reach the site: the employer, its products and people (checked on every written file)
// (spelt with a bracket so that this file passes the same grep)
export const LEAK = /s[u]nday|p[i]ck-|g[x]p|l[o]kalise|z[e]lty|pay-at-t[a]ble|o[r]dering|o[r]kestro|c[a]tering|c[a]role|l[e]ane|t[a]npi|e[p]arres|\b(r[ée]mi|n[i]colas|h[e]nry|n[o]emi|g[r]ange|r[o]ser|k[r][0-9])\b/i

// ---- the patches: [file, from, to], exact substrings of the (comment-free) code -----------------------------------
const PATCH = [
  ...['cerveau/board.js', 'cerveau/pilot.js', 'sujet/board.js', 'review/board.js'].map((f) => [f, "from '/kit/kit.js'", "from '../kit/kit.js'"]),
  ['cerveau/board.js', /const ORDER = \[[^\]]*\]/, `const ORDER = ${JSON.stringify(SPACES)}`],
  // the demo is a working day: never the evening light
  ['cerveau/evening.js', /return (p\.weekday[^\n]*)/, 'return false && ($1)'],
  ['cerveau/palette.js', /space: \{[^}]*\}/, `space: ${JSON.stringify(SPACE_COLORS.dark).replace(/"/g, "'")}`],
  ['cerveau/palette.js', /(light: \{\s*)space: \{[^}]*\}/, `$1space: ${JSON.stringify(SPACE_COLORS.light).replace(/"/g, "'")}`],
  // the subject board sits in the brain's slot, itself in the site's page: its host is its parent, not the top window
  ['sujet/board.js', 'const inSlot = top !== window', 'const inSlot = parent !== window'],
  ['sujet/board.js', /\btop\.postMessage\(/g, 'parent.postMessage('],
  ['sujet/board.js', /const SCREENS = \{[^\n]*\}/, 'const SCREENS = {}'],
  // the live dictation comes from a local service (hush): none on a website (EventSource is inert, see demo/shim.js)
  ['sujet/board.js', "const HUSH = 'http://127.0.0.1:9335'", "const HUSH = ''"],
  ['sujet/board.js', 'location.assign(`/b/${repo}/review/`)', "location.assign('../review/index.html')"],
  ['sujet/view.js', /'s[u]ndayapp\.slack\.com'/, "'example.slack.com'"],
  ['kit/kit.js', /\?\.replace\(\/\^s[u]nday-env: \/, ''\)/, ''],
  ['kit/kit.js', /'accès à refaire \(voir le board Accès S[u]nday\)'/, "'access to redo'"],
  ['sujet/board.js', /'Quel sujet \? Ajoute \?subject=s[u]nday\/k[r]2 à l\\'adresse\.'/, "'Which subject? Add ?subject=northwind/checkout to the address.'"],
  // an action's answer here explains what it would do: give it the time to be read
  ['kit/kit.js', "r.ok ? 'good' : 'critical', r.ok ? 3000 : 12000)", "r.ok ? 'good' : 'critical', r.ok ? (r.output ? 7000 : 3000) : 12000)"],
  // the review: no browser notification prompt in a demo, and its queue state (a French key of the CLI) shown in English
  ['review/board.js', /addEventListener\('click', \(\) => \{ if \('Notification' in window[^\n]*\n/, ''],
  ['review/board.js', "h('span', {}, r.state))))", "h('span', {}, r.state === 'à revoir' ? 'to review' : r.state))))"],
  // the review's diff editor (Monaco) comes from a CDN in the real page: the demo keeps it, from the same CDN
]

// ---- comments out (acorn, so a // inside a string or a regex stays) ------------------------------------------------
function parse(src) {
  const comments = []
  const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module', allowAwaitOutsideFunction: true, onComment: comments })
  return { ast, comments }
}
function stripComments(src) {
  const { comments } = parse(src)
  let out = src
  for (const c of [...comments].sort((a, b) => b.start - a.start)) {
    const before = out.slice(0, c.start), after = out.slice(c.end)
    out = before + (c.type === 'Block' && !/\n/.test(out.slice(c.start, c.end)) ? ' ' : '') + after
  }
  return out.split('\n').map((l) => l.replace(/[ \t]+$/, '')).filter((l, i, all) => l !== '' || (all[i - 1] ?? '') !== '').join('\n')
}

// ---- English: substring rules, then whole literals on the parsed code -----------------------------------------------
const walk = (n, f) => {
  if (!n || typeof n.type !== 'string') return
  f(n)
  for (const k in n) { const v = n[k]; if (Array.isArray(v)) v.forEach((x) => walk(x, f)); else if (v && typeof v.type === 'string') walk(v, f) }
}
const used = new Set()
function english(rel, src) {
  for (const [file, from, to] of SUB) if (file === '*' || file === rel) { if (src.includes(from)) used.add(`S|${file}|${from}`); src = src.split(from).join(to) }
  const map = new Map(LIT.filter(([f]) => f === rel).map(([, fr, en]) => [fr, en]))
  if (!map.size) return src
  const { ast } = parse(src), edits = []
  walk(ast, (n) => {
    if (n.type === 'Literal' && typeof n.value === 'string' && map.has(n.value)) {
      const q = src[n.start], en = map.get(n.value)
      used.add(`L|${rel}|${n.value}`)
      edits.push([n.start, n.end, q + en.replace(/\\/g, '\\\\').split(q).join(`\\${q}`).replace(/\n/g, '\\n') + q])
    } else if (n.type === 'TemplateElement' && map.has(n.value.cooked)) {
      used.add(`L|${rel}|${n.value.cooked}`)
      edits.push([n.start, n.end, map.get(n.value.cooked).replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${')])
    }
  })
  for (const [s, e, t] of edits.sort((a, b) => b[0] - a[0])) src = src.slice(0, s) + t + src.slice(e)
  for (const [file, from, to] of POST) if (file === rel) src = src.split(from).join(to)
  return src
}

function patch(rel, src) {
  for (const [file, from, to] of PATCH) {
    if (file !== rel) continue
    const hit = typeof from === 'string' ? src.includes(from) : from.test(src)
    if (from instanceof RegExp) from.lastIndex = 0
    if (!hit) throw new Error(`patch not applied in ${rel}: ${from}`)
    src = typeof from === 'string' ? src.split(from).join(to) : src.replace(from, to)
  }
  return src
}

// ---- the board pages: the kit's shell, with the shim before the kit -------------------------------------------------
const TITLE = { cerveau: 'Brain', sujet: 'Subject', review: 'Commit review' }
// no hub here: no « ← Boards », no source chips, no terminal button; the bar spans the page (the kit's -20px margin is for padded boards)
const DEMO_CSS = '.k-top .k-home, .k-top .k-sources, .cv-cmux { display: none !important; } [data-skin="jarvis"] #board > .k-top { margin: 0; } #board > .k-top h1 { overflow: visible !important; }'
// the board's actions (labels in English); nothing runs: the shim answers them (demo/world.js act())
function actions(name) {
  const spec = JSON.parse(readFileSync(join(JARVIS, `boards/${name}/board.json`), 'utf8'))
  const en = (l) => LABELS[l] ?? l
  return Object.fromEntries(Object.entries(spec.actions || {}).map(([k, a]) => [k, { label: en(a.label ?? ''), ...(a.confirm ? { confirm: en(a.confirm) } : {}), ...(a.params ? { params: a.params } : {}) }]))
}
function shell(name) {
  const opts = { board: `jarvis/${name}`, title: TITLE[name], theme: 'dark', thumb: false, sources: [], actions: actions(name), jobs: [] }
  return `<!doctype html>
<!-- Snapshot of the Jarvis board "${name}" on fictional data, generated by src/app/demos/jarvis/_snapshot/snapshot.mjs: do not edit. -->
<html lang="en" data-skin="jarvis"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${TITLE[name]} · Jarvis demo</title>
<link rel="stylesheet" href="../kit/kit.css"><link rel="stylesheet" href="../kit/jarvis.css"><link rel="stylesheet" href="../demo/demo.css">
<style>${DEMO_CSS}</style></head>
<body><main id="board"></main>
<script type="module">
  import '../demo/shim.js'
  import { start } from '../kit/kit.js'
  start(${JSON.stringify(opts)})
  await import('./board.js')
  ${name === 'cerveau' ? "await import('../demo/demo.js')" : ''}
</script></body></html>
`
}
// action labels of the board.json files (french), the same way as the page strings
const LABELS = {
  'Ouvrir la session': 'Open the session', Arrêter: 'Stop', 'Clore + Done': 'Close + Done', Clore: 'Close', Répondre: 'Answer', Envoyer: 'Send', Lancer: 'Launch',
  'Garder pour plus tard': 'Keep for later', Jeter: 'Drop', Rouvrir: 'Reopen', 'Ouvrir le ticket': 'Open the ticket', Chercher: 'Search', Autoriser: 'Allow', Refuser: 'Deny',
  Interrompre: 'Interrupt', Renommer: 'Rename', 'Brief de la prochaine réunion': 'Brief of the next meeting', 'Couper / rouvrir': 'Mute / unmute', "Partager l'écran": 'Share the screen',
  'Lancer un passage': 'Run a pass', cmux: 'terminal', 'Ticket à Done': 'Ticket to Done', 'Valider et pousser': 'Validate and push', 'À reprendre': 'Send back', IntelliJ: 'IDE',
  Preuves: 'Proofs', Adopter: 'Adopt', Écarter: 'Discard', Retirer: 'Remove', 'Apprendre maintenant': 'Learn now',
}

// ---- go ---------------------------------------------------------------------------------------------------------------
const sha = execFileSync('git', ['-C', JARVIS, 'rev-parse', '--short', 'HEAD']).toString().trim()
const leaks = [], french = []
const FR = /[àâçéèêëîïôûùüœ]|\b(le|la|les|des|une|pour|sans|avec|dans|rien|toi|ton|tes|tu)\b/i
for (const [rel, from] of Object.entries(FILES)) {
  let src = readFileSync(join(JARVIS, from), 'utf8')
  if (rel.endsWith('.js')) {
    const stage = (what, f) => { try { const out = f(); parse(out); return out } catch (e) { throw new Error(`${rel}, after ${what}: ${e.message}`) } }
    src = stage('comments', () => stripComments(src))
    src = stage('english', () => english(rel, src))
    src = stage('patches', () => patch(rel, src))
    // French left in literals (CSS and markup aside)
    walk(parse(src).ast, (n) => {
      const v = n.type === 'Literal' && typeof n.value === 'string' ? n.value : n.type === 'TemplateElement' ? n.value.cooked : null
      if (v && FR.test(v) && !/[{};]\s*$/.test(v.trim()) && v.length < 300) french.push(`${rel}: ${JSON.stringify(v).slice(0, 90)}`)
    })
    src = `// Snapshot of jarvis ${from} @ ${sha} (comments removed, UI in English), by src/app/demos/jarvis/_snapshot/snapshot.mjs: do not edit.\n${src}`
  } else src = src.replace(/\/\*[\s\S]*?\*\//g, '')
  mkdirSync(dirname(join(OUT, rel)), { recursive: true })
  writeFileSync(join(OUT, rel), src)
  if (LEAK.test(src)) leaks.push(`${rel}: ${src.match(new RegExp(`.{0,40}${LEAK.source}.{0,40}`, 'i'))?.[0]}`)
}
for (const name of ['cerveau', 'sujet', 'review']) {
  const html = shell(name)
  writeFileSync(join(OUT, name, 'index.html'), html)
  if (LEAK.test(html)) leaks.push(`${name}/index.html`)
}

// the site's lint covers public/: a snapshot file the real code makes it flag is marked as not ours to fix
const { ESLint } = createRequire(join(SITE, 'package.json'))('eslint')
const eslint = new ESLint({ cwd: SITE })
for (const r of await eslint.lintFiles(Object.keys(FILES).filter((f) => f.endsWith('.js')).map((f) => join(OUT, f)))) {
  if (!r.messages.length) continue
  const text = readFileSync(r.filePath, 'utf8')
  writeFileSync(r.filePath, text.replace(/^(\/\/ Snapshot of[^\n]*\n)/, '$1/* eslint-disable */\n'))
}

const unused = [...SUB.map(([f, from]) => `S|${f}|${from}`).filter((k) => !k.startsWith('S|*|')), ...LIT.map(([f, fr]) => `L|${f}|${fr}`)].filter((k) => !used.has(k))
console.log(`snapshot of jarvis @ ${sha} → ${OUT}`)
if (unused.length) console.log(`\n${unused.length} English rules matched nothing:\n  ${unused.map((u) => u.slice(0, 110)).join('\n  ')}`)
if (french.length) console.log(`\n${french.length} strings still look French:\n  ${french.join('\n  ')}`)
if (leaks.length) { console.error(`\nLEAK — real names in the output:\n  ${leaks.join('\n  ')}`); process.exit(1) }
