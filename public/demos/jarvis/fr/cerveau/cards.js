// Snapshot of jarvis boards/cerveau/cards.js @ 39e5c46 (comments removed, UI in French, as in Jarvis), by src/demos/jarvis/_snapshot/snapshot.mjs: do not edit.
/* eslint-disable */
import { esc, inline } from './turn.js'

let Cards_frame = null
const Cards = (() => {
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag)
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue
      if (k === 'class') el.className = v
      else if (k === 'html') el.innerHTML = v
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v)
      else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v)
      else el.setAttribute(k, v === true ? '' : v)
    }
    for (const c of kids.flat()) if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(String(c)))
    return el
  }
  const ns = 'http://www.w3.org/2000/svg'
  const s = (tag, attrs = {}, ...kids) => { const e = document.createElementNS(ns, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); for (const c of kids) e.append(c); return e }

  function sent(card, payload, label) {
    let out = card.querySelector('.k-sent')
    if (!out) { out = h('div', { class: 'k-sent' }); card.append(out) }
    out.innerHTML = `<span class="k-sent-l">${esc(label || 'envoyé à l\'agent')}</span><code>${esc(JSON.stringify(payload))}</code>`
    card.classList.add('answered')
  }

  function segs(desc) {
    const p = String(desc || '').split(' · ')
    return p.map((x, i) => { const neg = x.startsWith('!'); const t = neg ? x.slice(1) : x; return `<span class="seg seg-${['sub', 'cost', 'gain'][i] || 'more'}${neg ? ' neg' : ''}">${inline(t)}</span>` }).join('')
  }
  function keys(card, n, pick) {
    card.tabIndex = 0
    card.addEventListener('keydown', (e) => {
      const i = Number(e.key) - 1
      if (i >= 0 && i < n && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); pick(i) }
    })
  }

  function question(q, onPick) {
    const qs = q.questions ? q.questions[0] : q
    const card = h('div', { class: 'jk jk-question' })
    const [ask, alert] = String(qs.question).split(/\s*⚠\s*/)
    card.append(h('div', { class: 'k-q' }, h('span', { class: 'k-chip' }, qs.header || 'Choix'), h('span', { html: inline(ask) })))
    if (alert) card.append(h('div', { class: 'k-alert', html: `⚠ ${inline(alert)}` }))
    const grid = h('div', { class: 'k-opts' })
    const pick = (i) => {
      const o = qs.options[i]
      grid.querySelectorAll('.k-opt').forEach((x, j) => x.classList.toggle('picked', j === i))
      sent(card, { answers: { [qs.question]: o.label } })
      onPick && setTimeout(() => onPick(o.label), 650)
    }
    qs.options.forEach((o, i) => {
      const reco = /\(Recommandé\)/.test(o.label)
      grid.append(h('button', { class: `k-opt${reco ? ' reco' : ''}`, onclick: () => pick(i) },
        h('span', { class: 'k-key' }, String(i + 1)),
        h('span', { class: 'k-lab' }, o.label.replace(/\s*\(Recommandé\)/, '')),
        reco ? h('span', { class: 'k-reco' }, 'recommandé') : null,
        o.preview ? h('span', { class: 'k-prev' }, frame(o.preview)) : null,
        h('span', { class: 'k-desc', html: segs(o.description) })))
    })
    card.append(grid)
    keys(card, qs.options.length, pick)
    return card
  }

  function mockups(spec, onPick) {
    const card = question({ question: spec.question, header: spec.header || 'Maquettes', options: spec.options.map((o) => ({ ...o, preview: o.mock })) }, onPick)
    card.classList.add('jk-mockups')
    return card
  }

  function graph(spec, onPick) {
    const card = h('div', { class: 'jk jk-graph' })
    card.append(h('div', { class: 'k-q' }, h('span', { class: 'k-chip' }, spec.header || 'Décision'), h('span', { html: inline(spec.question) })))
    const W = 760, rowH = 22, padY = 10
    const opts = spec.options
    const leaves = opts.map((o) => (o.pros || []).length + (o.cons || []).length + (o.then ? 1 : 0))
    const heights = leaves.map((n) => Math.max(2, n) * rowH + 18)
    const H = heights.reduce((a, b) => a + b, 0) + padY * 2
    const g = s('svg', { viewBox: `0 0 ${W} ${H}`, class: 'k-svg', role: 'img', 'aria-label': spec.question })
    const qx = 14, qw = 150, ox = 220, ow = 170, lx = 440
    const qy = H / 2
    const qBox = s('g', { class: 'n-q' })
    qBox.append(s('rect', { x: qx, y: qy - 26, width: qw, height: 52, rx: 8 }))
    const qt = s('foreignObject', { x: qx + 8, y: qy - 22, width: qw - 16, height: 44 })
    qt.append(h('div', { class: 'fo fo-q' }, spec.short || spec.question))
    qBox.append(qt)
    let y = padY
    const optEls = []
    opts.forEach((o, i) => {
      const hgt = heights[i], cy = y + hgt / 2
      const reco = !!o.recommended
      const grp = s('g', { class: `n-opt${reco ? ' reco' : ''}`, 'data-i': i, tabindex: 0 })
      grp.append(s('path', { class: 'edge', d: `M${qx + qw} ${qy} C ${qx + qw + 40} ${qy}, ${ox - 40} ${cy}, ${ox} ${cy}` }))
      grp.append(s('rect', { class: 'box', x: ox, y: cy - 17, width: ow, height: 34, rx: 7 }))
      const ot = s('foreignObject', { x: ox + 8, y: cy - 14, width: ow - 16, height: 28 })
      ot.append(h('div', { class: 'fo fo-o' }, h('b', {}, `${i + 1}`), ' ', o.label))
      grp.append(ot)
      const items = [...(o.pros || []).map((t) => ['pro', t]), ...(o.cons || []).map((t) => ['con', t]), ...(o.then ? [['then', o.then]] : [])]
      const top = cy - ((items.length - 1) * rowH) / 2
      items.forEach(([k, t], j) => {
        const ly = top + j * rowH
        grp.append(s('path', { class: `edge e-${k}`, d: `M${ox + ow} ${cy} C ${ox + ow + 30} ${cy}, ${lx - 30} ${ly}, ${lx} ${ly}` }))
        const lt = s('foreignObject', { x: lx + 4, y: ly - 10, width: W - lx - 10, height: 20 })
        lt.append(h('div', { class: `fo fo-l l-${k}` }, h('span', { class: 'l-m' }, k === 'pro' ? '+' : k === 'con' ? '−' : '⇢'), ' ', t))
        grp.append(lt)
      })
      g.append(grp); optEls.push(grp)
      y += hgt
    })
    g.append(qBox)
    card.append(h('div', { class: 'k-svgwrap' }, g))
    const pick = (i) => {
      optEls.forEach((el, j) => el.classList.toggle('picked', j === i))
      card.classList.add('has-pick')
      sent(card, { answers: { [spec.question]: opts[i].label } })
      onPick && onPick(opts[i].label)
    }
    optEls.forEach((el, i) => {
      el.addEventListener('click', () => pick(i))
      el.addEventListener('mouseenter', () => card.classList.add('hovering'), { passive: true })
      el.addEventListener('mouseleave', () => card.classList.remove('hovering'), { passive: true })
    })
    keys(card, opts.length, pick)
    return card
  }

  function table(spec, onSend) {
    const card = h('div', { class: 'jk jk-table' })
    card.append(h('div', { class: 'k-q' }, h('span', { class: 'k-chip' }, spec.header || 'Sélection'), h('span', { html: inline(spec.question || spec.title) })))
    const cols = spec.columns
    const state = spec.rows.map((r) => ({ on: r.selected !== false, vals: { ...r.values }, edited: {} }))
    const tbody = h('tbody')
    const bar = h('div', { class: 'k-bar' })
    const send = h('button', { class: 'k-send', onclick: () => {
      const rows = spec.rows.map((r, i) => ({ id: r.id, ...state[i].vals, on: state[i].on })).filter((r) => r.on).map(({ on, ...r }) => r)
      sent(card, { selected: rows })
      onSend && onSend(rows)
    } }, 'Envoyer')
    const update = () => {
      const n = state.filter((x) => x.on).length, e = state.reduce((a, x) => a + Object.keys(x.edited).length, 0)
      bar.firstChild.textContent = `${n} sur ${state.length} cochée${n > 1 ? 's' : ''}${e ? ` · ${e} valeur${e > 1 ? 's' : ''} corrigée${e > 1 ? 's' : ''}` : ''}`
    }
    bar.append(h('span', { class: 'k-count' }), send)
    spec.rows.forEach((r, i) => {
      const tr = h('tr', { class: state[i].on ? 'on' : '' })
      const cb = h('input', { type: 'checkbox', 'aria-label': `cocher ${r.label || r.id}` })
      cb.checked = state[i].on
      cb.addEventListener('change', () => { state[i].on = cb.checked; tr.classList.toggle('on', cb.checked); update() })
      tr.append(h('td', { class: 'c-cb' }, cb))
      cols.forEach((c) => {
        const v = r.values[c.key]
        if (c.choice) {
          const seg = h('div', { class: 'seg3', role: 'radiogroup', 'aria-label': c.label })
          const draw = () => seg.querySelectorAll('button').forEach((b) => { const on = b.dataset.v === state[i].vals[c.key]; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)) })
          c.choice.forEach((opt) => seg.append(h('button', { 'data-v': opt, role: 'radio', class: `v-${opt.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '')}`, onclick: () => { state[i].vals[c.key] = opt; if (opt !== v) state[i].edited[c.key] = 1; else delete state[i].edited[c.key]; seg.classList.toggle('edited', opt !== v); draw(); update() } }, opt)))
          draw()
          tr.append(h('td', { class: 'c-seg' }, seg))
        } else if (c.edit) {
          const inp = h('input', { class: 'c-in', value: v ?? '', 'aria-label': c.label, inputmode: c.num ? 'decimal' : null })
          inp.addEventListener('input', () => { state[i].vals[c.key] = c.num ? Number(inp.value) : inp.value; if (String(inp.value) !== String(v)) state[i].edited[c.key] = 1; else delete state[i].edited[c.key]; inp.classList.toggle('edited', !!state[i].edited[c.key]); update() })
          tr.append(h('td', { class: 'c-edit' }, inp))
        } else tr.append(h('td', { class: c.num ? 'num' : c.dim ? 'dim' : '', html: c.badge && v ? `<span class="badge b-${esc(String(v).toLowerCase().replace(/\W+/g, '-'))}">${esc(v)}</span>` : inline(v ?? '') }))
      })
      tbody.append(tr)
    })
    card.append(h('div', { class: 'k-tablewrap' }, h('table', {}, h('thead', {}, h('tr', {}, h('th', {}), ...cols.map((c) => h('th', { class: c.num ? 'num' : '' }, c.label)))), tbody)))
    card.append(bar)
    update()
    return card
  }

  function matrix(spec, onPick) {
    const card = h('div', { class: 'jk jk-matrix' })
    card.append(h('div', { class: 'k-q' }, h('span', { class: 'k-chip' }, spec.header || 'Comparer'), h('span', { html: inline(spec.question) })))
    const t = h('table')
    const head = h('tr', {}, h('th', {}), ...spec.options.map((o, j) => h('th', { class: o.recommended ? 'reco' : '' }, h('button', { class: 'm-pick', onclick: () => pick(j) }, h('span', { class: 'k-key' }, String(j + 1)), o.label), o.recommended ? h('span', { class: 'k-reco' }, 'recommandé') : null)))
    t.append(h('thead', {}, head))
    const tb = h('tbody')
    spec.criteria.forEach((c, i) => {
      tb.append(h('tr', {}, h('th', { class: 'crit' }, c.label, c.weight > 1 ? h('span', { class: 'w' }, ` ×${c.weight}`) : null),
        ...spec.options.map((o) => { const sc = o.scores[i]; return h('td', { class: `sc s${sc[0]}${o.recommended ? ' reco' : ''}` }, h('span', { class: 'dots', html: '●'.repeat(sc[0]) + '<i>' + '●'.repeat(3 - sc[0]) + '</i>' }), h('span', { class: 'note' }, sc[1] || '')) })))
    })
    t.append(tb)
    card.append(h('div', { class: 'k-tablewrap' }, t))
    const pick = (j) => { card.querySelectorAll('th .m-pick').forEach((b, k) => b.classList.toggle('picked', k === j)); sent(card, { answers: { [spec.question]: spec.options[j].label } }); onPick && onPick(spec.options[j].label) }
    keys(card, spec.options.length, pick)
    return card
  }

  function delivery(spec) {
    const card = h('div', { class: 'jk jk-delivery' })
    card.append(h('div', { class: 'd-verdict', html: inline(spec.verdict) }))
    const rows = h('div', { class: 'd-rows' })
    for (const r of spec.items) rows.append(h('div', { class: `d-row d-${r.state}` }, h('span', { class: 'd-m' }), h('span', { html: inline(r.text) }), r.proof ? h('span', { class: 'd-proof', html: inline(r.proof) }) : null))
    card.append(rows)
    if (spec.commits?.length) {
      const byRepo = {}
      for (const c of spec.commits) (byRepo[c.repo] ||= []).push(c)
      card.append(h('div', { class: 'd-commits' }, ...Object.entries(byRepo).map(([repo, cs]) => h('div', { class: 'd-repo' }, h('span', { class: 'd-rn' }, repo), ...cs.map((c) => h('span', { class: 'd-c' }, h('code', {}, c.sha), ' ', c.title, c.state ? h('span', { class: `d-cs cs-${c.state}` }, c.state) : null))))))
    }
    if (spec.next) card.append(h('div', { class: 'c-tail c-next' }, h('span', { class: 'c-mark' }, '👉'), h('span', { html: inline(spec.next) })))
    return card
  }

  function spark(pts, w = 120, hgt = 28) {
    const mx = Math.max(...pts), mn = Math.min(...pts)
    const x = (i) => (i / (pts.length - 1)) * (w - 4) + 2, y = (v) => hgt - 3 - ((v - mn) / Math.max(1e-9, mx - mn)) * (hgt - 6)
    const d = pts.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ')
    return `<svg class="spark" viewBox="0 0 ${w} ${hgt}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none"/><circle cx="${x(pts.length - 1)}" cy="${y(pts[pts.length - 1])}" r="2.4"/></svg>`
  }
  function metrics(spec) {
    const card = h('div', { class: 'jk jk-metrics' })
    if (spec.title) card.append(h('div', { class: 'k-q' }, h('span', { class: 'k-chip' }, spec.header || 'Mesure'), h('span', { html: inline(spec.title) })))
    card.append(h('div', { class: 'm-tiles' }, ...spec.tiles.map((t) => h('div', { class: `m-tile${t.tone ? ' t-' + t.tone : ''}` },
      h('div', { class: 'm-v' }, t.value, t.unit ? h('span', { class: 'm-u' }, t.unit) : null),
      h('div', { class: 'm-l' }, t.label),
      t.points ? h('div', { class: 'm-sp', html: spark(t.points) }) : null,
      t.vs ? h('div', { class: 'm-vs' }, ...t.vs.map((x) => h('div', { class: `m-vs-r${x.win ? ' win' : ''}` }, h('span', { class: 'm-vs-l' }, x.label), h('span', { class: 'm-vs-t' }, h('span', { style: { width: x.pct + '%' } })), h('span', { class: 'm-vs-v' }, x.value)))) : null,
      t.delta ? h('div', { class: 'm-d' }, t.delta) : null))))
    return card
  }

  function timeline(spec) {
    const card = h('div', { class: 'jk jk-timeline' })
    if (spec.title) card.append(h('div', { class: 'k-q' }, h('span', { class: 'k-chip' }, spec.header || 'Étapes'), h('span', { html: inline(spec.title) })))
    card.append(h('ol', { class: 'tl-steps' }, ...spec.steps.map((st) => h('li', { class: `tl-${st.state}` }, h('span', { class: 'tl-m' }), h('span', { class: 'tl-t', html: inline(st.label) }), st.when ? h('span', { class: 'tl-w' }, st.when) : null, st.note ? h('span', { class: 'tl-n', html: inline(st.note) }) : null))))
    return card
  }

  function flow(spec) {
    const card = h('div', { class: 'jk jk-flow' })
    if (spec.title) card.append(h('div', { class: 'k-q' }, h('span', { class: 'k-chip' }, spec.header || 'Flux'), h('span', { html: inline(spec.title) })))
    const cols = spec.columns, W = 760, colW = W / cols.length, bw = Math.min(170, colW - 40), bh = 46
    const maxRows = Math.max(...cols.map((c) => c.length))
    const H = maxRows * (bh + 22) + 20
    const pos = {}
    cols.forEach((c, i) => c.forEach((n, j) => { const x = i * colW + (colW - bw) / 2, y = 10 + j * (bh + 22) + ((maxRows - c.length) * (bh + 22)) / 2; pos[n.id] = { x, y, n } }))
    const g = s('svg', { viewBox: `0 0 ${W} ${H}`, class: 'k-svg', role: 'img', 'aria-label': spec.title || 'flux' })
    const defs = s('defs')
    const mk = (id, cls) => { const m = s('marker', { id, viewBox: '0 0 8 8', refX: 7, refY: 4, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }); m.append(s('path', { d: 'M0 0 8 4 0 8z', class: cls })); defs.append(m) }
    const uid = 'f' + Math.random().toString(36).slice(2, 7)
    mk(uid + 'a', 'mk'); mk(uid + 'h', 'mk hot')
    g.append(defs)
    for (const e of spec.edges) {
      const a = pos[e.from], b = pos[e.to]
      if (!a || !b) continue
      const x1 = a.x + bw, y1 = a.y + bh / 2, x2 = b.x, y2 = b.y + bh / 2
      g.append(s('path', { class: `edge${e.hot ? ' hot' : ''}`, d: `M${x1} ${y1} C ${x1 + 40} ${y1}, ${x2 - 40} ${y2}, ${x2 - 2} ${y2}`, 'marker-end': `url(#${uid}${e.hot ? 'h' : 'a'})` }))
      if (e.label) { const lt = s('foreignObject', { x: (x1 + x2) / 2 - 60, y: (y1 + y2) / 2 - 18, width: 120, height: 16 }); lt.append(h('div', { class: `fo fo-e${e.hot ? ' hot' : ''}` }, e.label)); g.append(lt) }
    }
    for (const { x, y, n } of Object.values(pos)) {
      const grp = s('g', { class: `n-box${n.hot ? ' hot' : ''}${n.ghost ? ' ghost' : ''}` })
      grp.append(s('rect', { x, y, width: bw, height: bh, rx: 8 }))
      const fo = s('foreignObject', { x: x + 6, y: y + 4, width: bw - 12, height: bh - 8 })
      fo.append(h('div', { class: 'fo fo-b' }, h('b', {}, n.label), n.sub ? h('span', {}, n.sub) : null))
      grp.append(fo); g.append(grp)
    }
    card.append(h('div', { class: 'k-svgwrap' }, g))
    return card
  }

  function beforeAfter(spec) {
    const card = h('div', { class: 'jk jk-ba' })
    if (spec.title) card.append(h('div', { class: 'k-q' }, h('span', { class: 'k-chip' }, spec.header || 'Avant / après'), h('span', { html: inline(spec.title) })))
    const after = h('div', { class: 'ba-pane ba-after' }, frame(spec.after)), before = h('div', { class: 'ba-pane ba-before' }, frame(spec.before))
    const handle = h('div', { class: 'ba-handle', role: 'slider', tabindex: 0, 'aria-label': 'avant / après', 'aria-valuemin': 0, 'aria-valuemax': 100 })
    const stage = h('div', { class: 'ba-stage' }, after, before, handle, h('span', { class: 'ba-tag l' }, 'avant'), h('span', { class: 'ba-tag r' }, 'après'))
    const set = (p) => { p = Math.max(0, Math.min(100, p)); stage.style.setProperty('--p', p + '%'); handle.setAttribute('aria-valuenow', Math.round(p)) }
    let drag = false
    const at = (e) => { const r = stage.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 100) }
    stage.addEventListener('pointerdown', (e) => { drag = true; stage.setPointerCapture(e.pointerId); at(e) })
    stage.addEventListener('pointermove', (e) => drag && at(e))
    stage.addEventListener('pointerup', () => (drag = false))
    handle.addEventListener('keydown', (e) => { const p = parseFloat(stage.style.getPropertyValue('--p')) || 50; if (e.key === 'ArrowLeft') set(p - 5); if (e.key === 'ArrowRight') set(p + 5) })
    set(spec.start ?? 50)
    card.append(stage)
    return card
  }

  function rank(spec, onSend) {
    const card = h('div', { class: 'jk jk-rank' })
    card.append(h('div', { class: 'k-q' }, h('span', { class: 'k-chip' }, spec.header || 'Ordre'), h('span', { html: inline(spec.question) })))
    const list = h('ol', { class: 'r-list' })
    const items = spec.items.slice()
    const draw = () => {
      list.replaceChildren(...items.map((it, i) => {
        const li = h('li', { draggable: 'true', tabindex: 0, 'data-i': i }, h('span', { class: 'r-n' }, String(i + 1)), h('span', { class: 'r-t', html: inline(it.label) }), it.note ? h('span', { class: 'r-note', html: inline(it.note) }) : null, h('span', { class: 'r-grip', html: '⋮⋮' }))
        li.addEventListener('dragstart', (e) => { e.dataTransfer.setData('text/plain', String(i)); li.classList.add('drag') })
        li.addEventListener('dragend', () => li.classList.remove('drag'))
        li.addEventListener('dragover', (e) => { e.preventDefault(); li.classList.add('over') })
        li.addEventListener('dragleave', () => li.classList.remove('over'))
        li.addEventListener('drop', (e) => { e.preventDefault(); const from = Number(e.dataTransfer.getData('text/plain')); move(from, i) })
        li.addEventListener('keydown', (e) => { if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); const to = i + (e.key === 'ArrowUp' ? -1 : 1); if (to >= 0 && to < items.length) { move(i, to); list.children[to].focus() } } })
        return li
      }))
    }
    const move = (from, to) => { const [x] = items.splice(from, 1); items.splice(to, 0, x); draw(); card.classList.remove('answered') }
    draw()
    card.append(list, h('div', { class: 'k-bar' }, h('span', { class: 'k-count' }, 'glisser, ou alt + ↑ ↓'), h('button', { class: 'k-send', onclick: () => { const order = items.map((x) => x.id); sent(card, { order }); onSend && onSend(order) } }, 'Envoyer l\'ordre')))
    return card
  }

  function form(spec, onSend) {
    const card = h('div', { class: 'jk jk-form' })
    const qs = spec.questions, answers = qs.map((q) => (q.multi ? q.options.filter((o) => o.on).map((o) => o.label) : null))
    let at = 0
    const steps = h('div', { class: 'f-steps' })
    const body = h('div', { class: 'f-body' })
    const draw = () => {
      steps.replaceChildren(...qs.map((q, i) => h('button', { class: `f-step${i === at ? ' on' : ''}${answers[i] != null && (!q.multi || i < at) ? ' done' : ''}`, onclick: () => { at = i; draw() } }, q.id)), h('span', { class: 'f-of' }, `${at + 1} / ${spec.total || qs.length}`))
      const q = qs[at]
      const head = h('div', { class: 'k-q' }, h('span', { class: 'k-chip' }, q.id), h('span', { html: inline(q.question) }))
      if (q.multi) {
        const list = h('div', { class: 'f-multi' }, ...q.options.map((o) => {
          const on = answers[at].includes(o.label)
          return h('button', { class: `f-pick${on ? ' on' : ''}${o.hint ? ' hint' : ''}`, onclick: () => { const a = answers[at]; const k = a.indexOf(o.label); k >= 0 ? a.splice(k, 1) : a.push(o.label); draw() } }, h('span', { class: 'f-box' }), h('span', {}, o.label), o.note ? h('span', { class: 'f-note' }, o.note) : null)
        }))
        body.replaceChildren(head, q.lead ? h('p', { class: 'f-lead', html: inline(q.lead) }) : '', list, h('div', { class: 'k-bar' }, h('span', { class: 'k-count' }, `${answers[at].length} coché${answers[at].length > 1 ? 's' : ''} · l'agent a pré-coché sa proposition`), h('button', { class: 'k-send', onclick: () => next() }, at < qs.length - 1 ? 'Suivante' : 'Envoyer')))
      } else {
        const opts = h('div', { class: 'k-opts' }, ...q.options.map((o, i) => h('button', { class: `k-opt${answers[at] === o.label ? ' picked' : ''}${o.reco ? ' reco' : ''}`, onclick: () => { answers[at] = o.label; draw(); setTimeout(next, 220) } }, h('span', { class: 'k-key' }, String(i + 1)), h('span', { class: 'k-lab' }, o.label), o.reco ? h('span', { class: 'k-reco' }, 'recommandé') : null, o.description ? h('span', { class: 'k-desc', html: inline(o.description) }) : null)))
        body.replaceChildren(head, q.lead ? h('p', { class: 'f-lead', html: inline(q.lead) }) : '', opts)
      }
    }
    const next = () => { if (at < qs.length - 1) { at++; draw() } else { const out = {}; qs.forEach((q, i) => (out[q.id] = answers[i])); sent(card, { answers: out }); onSend && onSend(out) } }
    card.append(steps, body)
    card.tabIndex = 0
    card.addEventListener('keydown', (e) => { const q = qs[at]; const i = Number(e.key) - 1; if (!q.multi && i >= 0 && i < q.options.length) { e.preventDefault(); answers[at] = q.options[i].label; draw(); setTimeout(next, 220) } })
    draw()
    return card
  }

  function tree(spec) {
    const card = h('div', { class: 'jk jk-tree' })
    if (spec.title) card.append(h('div', { class: 'k-q' }, h('span', { class: 'k-chip' }, spec.header || 'Arbre'), h('span', { html: inline(spec.title) })))
    const node = (n, depth) => {
      const kids = n.children || []
      const row = h('div', { class: `tr-n s-${n.state || 'open'}${n.warn ? ' warn' : ''}`, style: { '--d': depth } },
        h('span', { class: 'tr-m' }), h('span', { class: 'tr-id' }, n.id || ''), h('span', { class: 'tr-t', html: inline(n.label) }),
        n.count ? h('span', { class: 'tr-c' }, n.count) : null,
        n.warn ? h('span', { class: 'tr-w', html: inline(n.warn) }) : null)
      return [row, ...kids.flatMap((k) => node(k, depth + 1))]
    }
    card.append(h('div', { class: 'tr-list' }, ...spec.nodes.flatMap((n) => node(n, 0))))
    if (spec.next) card.append(h('div', { class: 'c-tail c-next' }, h('span', { class: 'c-mark' }, '👉'), h('span', { html: inline(spec.next) })))
    return card
  }

  function bars(spec) {
    const card = h('div', { class: 'jk jk-bars' })
    if (spec.title) card.append(h('div', { class: 'k-q' }, h('span', { class: 'k-chip' }, spec.header || 'Chiffres'), h('span', { html: inline(spec.title) })))
    const max = Math.max(...spec.rows.map((r) => r.a))
    card.append(h('div', { class: 'b-legend' }, h('span', { class: 'b-a' }, spec.a), h('span', { class: 'b-x' }, spec.link), h('span', { class: 'b-b' }, spec.b)))
    card.append(h('div', { class: 'b-rows' }, ...spec.rows.map((r) => h('div', { class: 'b-row' },
      h('span', { class: 'b-l' }, r.label, r.sub ? h('span', { class: 'b-s' }, r.sub) : null),
      h('span', { class: 'b-track' }, h('span', { class: 'b-fill', style: { width: (r.a / max) * 100 + '%' } }), h('span', { class: 'b-v' }, r.av)),
      h('span', { class: 'b-r' }, r.bv)))))
    if (spec.foot) card.append(h('div', { class: 'b-foot', html: inline(spec.foot) }))
    return card
  }

  function frame(html) {
    const f = document.createElement('iframe')
    f.setAttribute('sandbox', '')
    f.className = 'jk-frame'
    f.srcdoc = `<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data: https:; style-src 'unsafe-inline'"><style>body{margin:0;padding:8px;background:#0d1117;color:#c5ccd4;font:12px/1.4 -apple-system,sans-serif}</style>${String(html ?? '')}`
    return f
  }

  Cards_frame = frame
  const RENDER = { question, mockups, graph, table, matrix, delivery, metrics, timeline, flow, beforeAfter, rank, form, tree, bars }
  return { h, render: (spec, cb) => { const f = RENDER[spec?.kind]; return f ? f(spec, cb) : h('div', { class: 'jk' }, `carte inconnue : ${spec?.kind}`) }, RENDER }
})()

export const frame = (html) => Cards_frame(html)

export const IN_KINDS = ['question', 'mockups', 'graph', 'table', 'matrix', 'rank', 'form']
export const OUT_KINDS = ['delivery', 'metrics', 'timeline', 'flow', 'beforeAfter', 'tree', 'bars', 'table']

export function render(spec, onAnswer) {
  const el = Cards.render(spec, onAnswer ? (v) => onAnswer(v) : undefined)
  el.classList.add(onAnswer ? 'live' : 'static')
  return el
}

export const CARDS_CSS = `
.jk { background: var(--cv-card); border: 1px solid var(--cv-edge); border-radius: 14px; padding: 16px; outline: none; }
.jk:focus-visible { border-color: var(--cv-amber); }
.jk .k-q { display: flex; gap: 10px; align-items: baseline; font-size: 15px; color: var(--cv-ink); margin-bottom: 12px; line-height: 1.45; }
.jk .k-chip { flex: none; font: 500 11px/1 var(--cv-mono); color: var(--cv-amber); border: 1px solid rgba(245, 165, 36, .35); border-radius: 5px; padding: 3px 6px; transform: translateY(-1px); }
.jk .k-alert { font-size: 13px; color: var(--cv-amber); margin: -4px 0 12px; }
.jk .k-opts { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 8px; }
.jk .k-opt { position: relative; display: grid; gap: 6px; align-content: start; text-align: left; border: 1px solid var(--cv-edge); background: var(--cv-field); border-radius: 10px; padding: 12px 12px 12px 40px; cursor: pointer; transition: border-color .15s, background .15s, transform .15s var(--ease); }
.jk .k-opt:hover { border-color: var(--cv-faint); background: var(--cv-hover); }
.jk .k-opt:active { transform: scale(.985); }
.jk .k-opt.reco { border-color: rgba(245, 165, 36, .45); }
.jk .k-opt.picked { border-color: var(--cv-amber); background: var(--cv-amber-bg); }
.jk.answered .k-opt:not(.picked) { opacity: .4; }
.jk .k-key { position: absolute; left: 12px; top: 12px; width: 18px; height: 18px; display: grid; place-items: center; font: 500 11px/1 var(--cv-mono); color: var(--cv-mute); border: 1px solid var(--cv-edge); border-bottom-width: 2px; border-radius: 4px; }
.jk .k-opt.reco .k-key { color: var(--cv-amber); border-color: rgba(245, 165, 36, .45); }
.jk .k-lab { font-size: 14px; font-weight: 600; color: var(--cv-ink); line-height: 1.3; }
.jk .k-reco { font: 500 10.5px/1 var(--cv-mono); color: var(--cv-amber); }
.jk .k-desc { display: grid; gap: 3px; font-size: 12.5px; line-height: 1.4; }
.jk .seg-sub { color: var(--cv-soft); }
.jk .seg-cost { color: var(--cv-mute); }
.jk .seg-cost::before { content: "coût "; color: var(--cv-faint); font: 10.5px var(--cv-mono); }
.jk .seg-gain { color: var(--cv-ok); }
.jk .seg-gain::before { content: "gain "; color: var(--cv-faint); font: 10.5px var(--cv-mono); }
.jk .seg.neg { color: var(--cv-ko); }
.jk .k-prev { display: block; border-radius: 8px; overflow: hidden; border: 1px solid var(--cv-line); background: var(--cv-bg); }
.jk-mockups .k-opts { grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); }
.jk-mockups .k-opt { padding: 10px; }
.jk-mockups .k-key { left: auto; right: 10px; top: 10px; z-index: 2; background: var(--cv-card); }
.jk .k-sent { margin-top: 12px; display: flex; gap: 10px; align-items: baseline; font-size: 12px; color: var(--cv-mute); animation: t-in .35s var(--ease) both; min-width: 0; }
.jk .k-sent-l { flex: none; color: var(--cv-ok); font: 11px var(--cv-mono); }
.jk .k-sent-l::before { content: "↳ "; }
.jk .k-sent code { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; background: transparent; padding: 0; color: var(--cv-soft); }
.jk .q-done { display: flex; gap: 8px; align-items: center; margin-top: 12px; padding: 9px 12px; border-radius: 10px; background: var(--cv-hover); font-size: 13.5px; color: var(--cv-soft); animation: t-in .35s var(--ease) both; }
.jk .q-done b { color: var(--cv-ink); }
.jk .q-done .ic { color: var(--cv-ok); }
.jk .k-svgwrap { overflow-x: auto; }
.jk .k-svg { width: 100%; min-width: 620px; height: auto; display: block; }
.jk .k-svg .edge { fill: none; stroke: var(--cv-edge); stroke-width: 1.4; transition: stroke .2s, opacity .2s; }
.jk .k-svg .n-q rect { fill: var(--cv-hover); stroke: var(--cv-faint); }
.jk .k-svg .n-opt .box { fill: var(--cv-field); stroke: var(--cv-edge); transition: stroke .2s, fill .2s; }
.jk .k-svg .n-opt { cursor: pointer; transition: opacity .2s; }
.jk .k-svg .n-opt.reco .box { stroke: rgba(245, 165, 36, .55); }
.jk .k-svg .n-opt.reco > .edge { stroke: rgba(245, 165, 36, .5); }
.jk-graph.hovering .n-opt:not(:hover) { opacity: .35; }
.jk-graph .n-opt:hover .box, .jk-graph .n-opt.picked .box { stroke: var(--cv-amber); fill: var(--cv-amber-bg); }
.jk-graph.has-pick .n-opt:not(.picked) { opacity: .3; }
.jk-graph .e-pro { stroke: rgba(61, 220, 151, .35); }
.jk-graph .e-con { stroke: rgba(255, 93, 93, .3); }
.jk-graph .e-then { stroke: var(--cv-faint); stroke-dasharray: 3 3; }
.jk .fo { font: 12.5px/1.3 var(--sans); color: var(--cv-ink2); height: 100%; display: flex; align-items: center; gap: 5px; overflow: hidden; }
.jk .fo-q { color: var(--cv-ink); font-weight: 600; font-size: 13px; line-height: 1.25; }
.jk .fo-o { color: var(--cv-ink); font-weight: 500; }
.jk .fo-o b { font: 500 11px var(--cv-mono); color: var(--cv-mute); }
.jk .fo-l { white-space: nowrap; color: var(--cv-soft); font-size: 12.5px; }
.jk .l-m { font: 600 12px var(--cv-mono); width: 10px; }
.jk .l-pro .l-m { color: var(--cv-ok); }
.jk .l-con .l-m { color: var(--cv-ko); }
.jk .l-then .l-m { color: var(--cv-mute); }
.jk .l-then { color: var(--cv-mute); font-style: italic; }
.jk-flow .n-box rect { fill: var(--cv-field); stroke: var(--cv-edge); }
.jk-flow .n-box.hot rect { stroke: var(--cv-amber); fill: var(--cv-amber-bg); }
.jk-flow .n-box.ghost rect { stroke-dasharray: 4 3; fill: transparent; }
.jk-flow .edge.hot { stroke: var(--cv-amber); stroke-width: 1.8; }
.jk-flow .mk { fill: var(--cv-faint); }
.jk-flow .mk.hot { fill: var(--cv-amber); }
.jk .fo-b { flex-direction: column; align-items: flex-start; justify-content: center; gap: 1px; }
.jk .fo-b b { font-size: 12.5px; color: var(--cv-ink); font-weight: 600; }
.jk .fo-b span { font: 10.5px var(--cv-mono); color: var(--cv-mute); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
.jk .fo-e { justify-content: center; font: 10.5px var(--cv-mono); color: var(--cv-mute); background: var(--cv-card); }
.jk .fo-e.hot { color: var(--cv-amber); }
.jk-tablewrap { overflow-x: auto; }
.jk table { border-collapse: collapse; width: 100%; font-size: 13px; }
.jk-table th { font: 500 11px var(--cv-mono); color: var(--cv-mute); text-align: left; padding: 6px 8px; border-bottom: 1px solid var(--cv-edge); white-space: nowrap; }
.jk-table td { padding: 7px 8px; border-bottom: 1px solid var(--cv-line); color: var(--cv-soft); transition: color .15s, background .15s; }
.jk-table tr.on td { color: var(--cv-ink); }
.jk-table tr:not(.on) td:not(.c-cb) { opacity: .45; }
.jk-table tr:hover td { background: var(--cv-hover); }
.jk-table .num { text-align: right; font-variant-numeric: tabular-nums; font-family: var(--cv-mono); font-size: 12px; }
.jk-table .dim { color: var(--cv-mute); font-size: 12px; }
.jk .c-cb { width: 28px; }
.jk .c-cb input { accent-color: var(--cv-amber); width: 15px; height: 15px; cursor: pointer; }
.jk .c-in { width: 100%; min-width: 70px; font: 12.5px var(--cv-mono); color: var(--cv-ink); background: transparent; border: 1px solid transparent; border-radius: 5px; padding: 3px 6px; }
.jk .c-in:hover { border-color: var(--cv-edge); }
.jk .c-in:focus { outline: none; border-color: var(--cv-amber); background: var(--cv-field); }
.jk .c-in.edited { color: var(--cv-amber); border-color: rgba(245, 165, 36, .35); }
.jk .badge { font: 500 11px/1 var(--cv-mono); padding: 3px 6px; border-radius: 4px; background: var(--cv-hover); color: var(--cv-soft); }
.jk .b-on, .jk .b-oui, .jk .b-actif, .jk .b-ok { color: var(--cv-ok); }
.jk .b-off, .jk .b-non { color: var(--cv-mute); }
.jk .b-ko, .jk .b-erreur { color: var(--cv-ko); }
.jk .k-bar { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-top: 12px; }
.jk .k-count { font: 12px var(--cv-mono); color: var(--cv-mute); }
.jk .k-send { border: 1px solid var(--cv-amber); background: var(--cv-amber); color: var(--cv-on-amber); border-radius: 8px; padding: 7px 14px; font: 600 13px/1 var(--sans); cursor: pointer; }
.jk .k-send:hover { filter: brightness(1.08); }
.jk-matrix th, .jk-matrix td { padding: 8px 10px; border-bottom: 1px solid var(--cv-line); text-align: left; vertical-align: top; }
.jk-matrix thead th { border-bottom: 1px solid var(--cv-edge); vertical-align: bottom; }
.jk-matrix th.crit { font: 500 13px var(--sans); color: var(--cv-ink2); white-space: nowrap; }
.jk-matrix .w { font: 11px var(--cv-mono); color: var(--cv-mute); }
.jk .m-pick { position: relative; border: 1px solid var(--cv-edge); background: var(--cv-field); border-radius: 8px; padding: 7px 10px 7px 32px; font: 600 13px/1.2 var(--sans); color: var(--cv-ink); cursor: pointer; text-align: left; }
.jk .m-pick .k-key { left: 7px; top: 6px; }
.jk .m-pick:hover { border-color: var(--cv-faint); }
.jk th.reco .m-pick { border-color: rgba(245, 165, 36, .5); }
.jk .m-pick.picked { border-color: var(--cv-amber); background: var(--cv-amber-bg); }
.jk th.reco .k-reco { display: block; margin-top: 5px; }
.jk .sc .dots { font-size: 10px; letter-spacing: 2px; color: var(--cv-ink2); }
.jk .sc .dots i { font-style: normal; color: var(--cv-faint); }
.jk .sc.s3 .dots { color: var(--cv-ok); }
.jk .sc.s0 .dots, .jk .sc.s1 .dots { color: var(--cv-ko); }
.jk .sc .note { display: block; font-size: 12px; color: var(--cv-mute); margin-top: 2px; }
.jk .sc.reco { background: rgba(245, 165, 36, .035); }
.jk .d-verdict { font-size: 16px; color: var(--cv-ink); font-weight: 500; margin-bottom: 12px; line-height: 1.45; }
.jk .d-rows { display: grid; gap: 2px; }
.jk .d-row { display: grid; grid-template-columns: 18px 1fr auto; gap: 8px; align-items: baseline; padding: 7px 0; border-top: 1px solid var(--cv-line); font-size: 13.5px; }
.jk .d-m { width: 8px; height: 8px; border-radius: 2px; transform: rotate(45deg) translateY(-1px); background: var(--m); justify-self: center; }
.jk .d-ok { --m: var(--cv-ok); }
.jk .d-warn { --m: var(--cv-amber); }
.jk .d-ko { --m: var(--cv-ko); }
.jk .d-wait { --m: var(--cv-faint); }
.jk .d-warn > span:nth-child(2) { color: var(--cv-ink); }
.jk .d-proof { font: 11px var(--cv-mono); color: var(--cv-mute); white-space: nowrap; }
.jk .d-commits { margin-top: 12px; display: grid; gap: 8px; }
.jk .d-repo { display: flex; flex-wrap: wrap; gap: 6px 10px; align-items: baseline; font-size: 12.5px; }
.jk .d-rn { font: 600 11.5px var(--cv-mono); color: var(--cv-ink); min-width: 120px; }
.jk .d-c { color: var(--cv-soft); }
.jk .d-cs { font: 10.5px var(--cv-mono); margin-left: 6px; padding: 2px 5px; border-radius: 4px; background: var(--cv-hover); }
.jk .cs-prod { color: var(--cv-ok); }
.jk .cs-local { color: var(--cv-amber); }
.jk .cs-alpha { color: var(--cv-live); }
.jk .m-tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; }
.jk .m-tile { border: 1px solid var(--cv-line); background: var(--cv-field); border-radius: 10px; padding: 12px; }
.jk .m-v { font: 600 26px/1 var(--display); color: var(--cv-ink); letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
.jk .m-u { font-size: 13px; color: var(--cv-soft); margin-left: 3px; font-weight: 500; }
.jk .m-l { font-size: 12.5px; color: var(--cv-soft); margin-top: 6px; line-height: 1.35; }
.jk .m-sp { margin-top: 8px; }
.jk .spark { width: 100%; height: 28px; }
.jk .spark path { stroke: var(--cv-soft); stroke-width: 1.4; vector-effect: non-scaling-stroke; }
.jk .spark circle { fill: var(--cv-ink); }
.jk .t-ok .spark path { stroke: var(--cv-ok); }
.jk .t-ok .spark circle { fill: var(--cv-ok); }
.jk .t-ko .spark path { stroke: var(--cv-ko); }
.jk .t-ko .spark circle { fill: var(--cv-ko); }
.jk .t-warn .m-v { color: var(--cv-amber); }
.jk .m-d { font: 11px var(--cv-mono); color: var(--cv-mute); margin-top: 4px; }
.jk .tl-steps { list-style: none; margin: 0; padding: 0; display: grid; gap: 0; }
.jk .tl-steps li { position: relative; display: grid; grid-template-columns: 24px 1fr auto; gap: 4px 10px; padding: 8px 0 10px; }
.jk .tl-steps li::before { content: ""; position: absolute; left: 11px; top: 22px; bottom: -8px; width: 1px; background: var(--cv-edge); }
.jk .tl-steps li:last-child::before { display: none; }
.jk .tl-m { width: 10px; height: 10px; border-radius: 2px; transform: rotate(45deg); margin: 6px 0 0 6px; border: 1.5px solid var(--cv-faint); background: var(--cv-card); z-index: 1; }
.jk .tl-done .tl-m { background: var(--cv-ok); border-color: var(--cv-ok); }
.jk .tl-now .tl-m { background: var(--cv-live); border-color: var(--cv-live); box-shadow: 0 0 0 4px rgba(94, 225, 240, .15); }
.jk .tl-you .tl-m { background: var(--cv-amber); border-color: var(--cv-amber); box-shadow: 0 0 0 4px rgba(245, 165, 36, .15); }
.jk .tl-t { font-size: 14px; color: var(--cv-ink2); }
.jk .tl-done .tl-t { color: var(--cv-soft); }
.jk .tl-now .tl-t, .jk .tl-you .tl-t { color: var(--cv-ink); font-weight: 500; }
.jk .tl-w { font: 11.5px var(--cv-mono); color: var(--cv-mute); }
.jk .tl-n { grid-column: 2 / 4; font-size: 12.5px; color: var(--cv-mute); }
.jk .ba-stage { --p: 50%; position: relative; border-radius: 10px; overflow: hidden; border: 1px solid var(--cv-line); cursor: ew-resize; user-select: none; touch-action: none; aspect-ratio: 16 / 8; background: var(--cv-bg); }
.jk .ba-pane { position: absolute; inset: 0; }
.jk .ba-before { clip-path: inset(0 calc(100% - var(--p)) 0 0); }
.jk .ba-handle { position: absolute; top: 0; bottom: 0; left: var(--p); width: 2px; background: var(--cv-amber); transform: translateX(-1px); }
.jk .ba-handle::after { content: "⟷"; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; background: var(--cv-amber); color: var(--cv-on-amber); font-size: 14px; }
.jk .ba-tag { position: absolute; top: 10px; font: 500 11px/1 var(--cv-mono); color: var(--cv-ink); background: rgba(7, 9, 13, .7); padding: 4px 7px; border-radius: 4px; }
.jk .ba-tag.l { left: 10px; }
.jk .ba-tag.r { right: 10px; }
.jk .r-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.jk .r-list li { display: grid; grid-template-columns: 26px 1fr auto 20px; gap: 10px; align-items: center; padding: 9px 10px; border: 1px solid var(--cv-edge); border-radius: 9px; background: var(--cv-field); cursor: grab; font-size: 14px; color: var(--cv-ink); transition: transform .15s var(--ease), border-color .15s; }
.jk .r-list li:hover { border-color: var(--cv-faint); }
.jk .r-list li.drag { opacity: .4; }
.jk .r-list li.over { border-color: var(--cv-amber); }
.jk .r-n { font: 600 12px var(--cv-mono); color: var(--cv-mute); text-align: center; }
.jk .r-list li:first-child .r-n { color: var(--cv-amber); }
.jk .r-note { font-size: 12px; color: var(--cv-mute); }
.jk .r-grip { color: var(--cv-faint); font-size: 12px; letter-spacing: -2px; }
.jk .rg-row { display: grid; grid-template-columns: 120px 1fr; gap: 18px; align-items: center; margin: 8px 0 14px; }
.jk .rg-val { font: 600 26px/1 var(--display); color: var(--cv-ink); font-variant-numeric: tabular-nums; }
.jk-range.at-reco .rg-val { color: var(--cv-amber); }
.jk .rg-track { position: relative; padding: 14px 0 18px; }
.jk .rg-track input { width: 100%; accent-color: var(--cv-amber); }
.jk .rg-reco { position: absolute; bottom: 0; transform: translateX(-50%); font: 10.5px var(--cv-mono); color: var(--cv-amber); white-space: nowrap; }
.jk .rg-reco::before { content: ""; position: absolute; left: 50%; top: -9px; width: 1px; height: 7px; background: var(--cv-amber); }
.jk .rg-out { font-size: 14px; color: var(--cv-ink2); padding: 10px 12px; border-radius: 10px; background: var(--cv-hover); min-height: 44px; }
.jk .rg-out b { color: var(--cv-ink); }
.jk .mq { font: 9px/1.3 var(--sans); color: var(--cv-soft); padding: 8px; height: 132px; display: grid; gap: 5px; align-content: start; }
.jk .mq .bar { height: 6px; border-radius: 3px; background: var(--cv-edge); }
.jk .mq .bar.s { width: 55%; }
.jk .mq .bar.m { width: 75%; }
.jk .mq .bar.a { background: var(--cv-amber); width: 40%; }
.jk .mq .bar.c { background: var(--cv-live); opacity: .6; }
.jk .mq .bar.g { background: var(--cv-ok); opacity: .7; }
.jk .mq .box { border: 1px solid var(--cv-edge); border-radius: 4px; padding: 5px; display: grid; gap: 4px; }
.jk .mq .row { display: flex; gap: 4px; align-items: center; }
.jk .mq .dia { width: 7px; height: 7px; transform: rotate(45deg); border-radius: 1px; background: var(--cv-blue); flex: none; }
.jk .mq .tail { border-radius: 4px; background: var(--cv-amber-bg); box-shadow: inset 2px 0 0 var(--cv-amber); height: 14px; }
@media (max-width: 980px) {
.jk .hero-grid, .jk .two, .jk .cat, .jk .cat-foot { grid-template-columns: 1fr; }
.jk .rules { grid-template-columns: 1fr; }
.jk .rule-col { border-right: 0; border-bottom: 1px solid var(--cv-edge); }
.jk .stats { grid-template-columns: 1fr 1fr; }
.jk .stat:nth-child(3) { padding-left: 0; border-left: 0; }
.jk .quotes { grid-template-columns: 1fr; }
.jk .pipe { grid-template-columns: 1fr; }
.jk .pipe > div { border-radius: 0 !important; border-left: 1px solid var(--cv-edge) !important; border-top: 0; }
.jk .pipe > div:first-child { border-top: 1px solid var(--cv-edge); border-radius: 12px 12px 0 0 !important; }
.jk .pipe > div:last-child { border-radius: 0 0 12px 12px !important; }
.jk .pipe > div + div::before { display: none; }
.jk .cat-nav { position: static; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); }
.jk h1 { font-size: 34px; }
}
@media (max-width: 560px) {
.jk .wrap { padding: 0 16px; }
.jk .stats { grid-template-columns: 1fr; }
.jk .stat + .stat { padding-left: 0; border-left: 0; border-top: 1px solid var(--cv-line); }
}
.jk .c-seg { white-space: nowrap; }
.jk .seg3 { display: inline-flex; border: 1px solid var(--cv-edge); border-radius: 7px; overflow: hidden; }
.jk .seg3 button { border: 0; background: transparent; color: var(--cv-mute); font: 500 11.5px/1 var(--sans); padding: 6px 9px; cursor: pointer; }
.jk .seg3 button + button { border-left: 1px solid var(--cv-edge); }
.jk .seg3 button:hover { color: var(--cv-ink); background: var(--cv-hover); }
.jk .seg3 button.on { color: var(--cv-ink); background: var(--cv-hover); box-shadow: inset 0 -2px 0 var(--cv-soft); }
.jk .seg3 button.on.v-reutiliser { box-shadow: inset 0 -2px 0 var(--cv-ok); }
.jk .seg3 button.on.v-adapter { box-shadow: inset 0 -2px 0 var(--cv-live); }
.jk .seg3 button.on.v-dupliquer { box-shadow: inset 0 -2px 0 var(--cv-ko); }
.jk .seg3.edited { border-color: rgba(245, 165, 36, .5); }
.jk .f-steps { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-bottom: 14px; }
.jk .f-step { border: 1px solid var(--cv-edge); background: transparent; color: var(--cv-mute); font: 500 11px/1 var(--cv-mono); padding: 5px 8px; border-radius: 6px; cursor: pointer; }
.jk .f-step.on { color: var(--cv-ink); border-color: var(--cv-amber); }
.jk .f-step.done { color: var(--cv-ok); }
.jk .f-step.done::before { content: "✓ "; }
.jk .f-of { margin-left: auto; font: 11px var(--cv-mono); color: var(--cv-mute); }
.jk .f-lead { margin: -4px 0 12px; font-size: 13.5px; color: var(--cv-soft); }
.jk .f-multi { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 6px; }
.jk .f-pick { display: grid; grid-template-columns: 16px 1fr; gap: 2px 10px; align-items: center; text-align: left; border: 1px solid var(--cv-edge); background: var(--cv-field); border-radius: 9px; padding: 9px 11px; color: var(--cv-soft); font-size: 13.5px; cursor: pointer; transition: border-color .15s, color .15s; }
.jk .f-pick:hover { border-color: var(--cv-faint); }
.jk .f-pick.on { color: var(--cv-ink); border-color: rgba(245, 165, 36, .45); }
.jk .f-box { width: 14px; height: 14px; border-radius: 4px; border: 1.5px solid var(--cv-faint); }
.jk .f-pick.on .f-box { background: var(--cv-amber); border-color: var(--cv-amber); box-shadow: inset 0 0 0 2px var(--cv-field); }
.jk .f-note { grid-column: 2; font-size: 11.5px; color: var(--cv-mute); }
.jk .tr-list { display: grid; gap: 1px; }
.jk .tr-n { display: grid; grid-template-columns: 12px 74px minmax(0, 1fr) auto; gap: 4px 10px; align-items: baseline; padding: 6px 8px 6px calc(8px + var(--d) * 22px); border-radius: 7px; font-size: 13.5px; position: relative; }
.jk .tr-n:hover { background: var(--cv-hover); }
.jk .tr-n + .tr-n { border-top: 1px solid var(--cv-line); }
.jk .tr-m { width: 8px; height: 8px; border-radius: 2px; transform: rotate(45deg); border: 1.5px solid var(--cv-soft); }
.jk .s-done .tr-m { background: var(--cv-ok); border-color: var(--cv-ok); }
.jk .s-risk .tr-m { border-color: var(--cv-amber); }
.jk .s-done .tr-t { color: var(--cv-mute); }
.jk .tr-id { font: 11.5px var(--cv-mono); color: var(--cv-mute); }
.jk .tr-t { color: var(--cv-ink2); }
.jk .tr-c { font: 11px var(--cv-mono); color: var(--cv-mute); }
.jk .tr-w { grid-column: 3 / 5; font-size: 12.5px; color: var(--cv-amber); }
.jk .tr-w::before { content: "⚠ "; }
.jk .tr-n.warn { background: rgba(245, 165, 36, .035); }
.jk .b-legend { display: flex; gap: 10px; align-items: center; font: 11.5px var(--cv-mono); color: var(--cv-mute); margin-bottom: 10px; }
.jk .b-a { color: var(--cv-ink2); }
.jk .b-a::before { content: ""; display: inline-block; width: 10px; height: 6px; border-radius: 2px; background: var(--cv-soft); margin-right: 6px; }
.jk .b-b { color: var(--cv-ok); }
.jk .b-x { color: var(--cv-faint); }
.jk .b-rows { display: grid; gap: 6px; }
.jk .b-row { display: grid; grid-template-columns: minmax(0, 230px) minmax(0, 1fr) 70px; gap: 12px; align-items: center; font-size: 13px; }
.jk .b-l { color: var(--cv-ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.jk .b-s { color: var(--cv-mute); margin-left: 6px; font-size: 12px; }
.jk .b-track { position: relative; height: 18px; background: var(--cv-line); border-radius: 4px; overflow: hidden; }
.jk .b-fill { position: absolute; inset: 0 auto 0 0; background: color-mix(in srgb, var(--cv-soft) 55%, transparent); border-radius: 4px; }
.jk .b-v { position: absolute; left: 8px; top: 50%; transform: translateY(-50%); font: 500 11.5px var(--cv-mono); color: var(--cv-ink); }
.jk .b-r { font: 600 12.5px var(--cv-mono); color: var(--cv-ok); text-align: right; }
.jk .b-foot { margin-top: 12px; font-size: 13px; color: var(--cv-soft); }
.jk .m-vs { display: grid; gap: 4px; margin-top: 10px; }
.jk .m-vs-r { display: grid; grid-template-columns: 54px 1fr auto; gap: 8px; align-items: center; font: 11px var(--cv-mono); color: var(--cv-mute); }
.jk .m-vs-t { height: 6px; background: var(--cv-line); border-radius: 3px; overflow: hidden; }
.jk .m-vs-t span { display: block; height: 100%; background: var(--cv-faint); border-radius: 3px; }
.jk .m-vs-r.win { color: var(--cv-ink); }
.jk .m-vs-r.win .m-vs-t span { background: var(--cv-ok); }
.jk .m-vs-v { white-space: nowrap; }
.jk { --ease: cubic-bezier(.2, .8, .2, 1); --sans: -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif; --display: var(--sans); margin: 8px 0; font: 14px/1.5 -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif; }
.jk button.k-send { color: var(--cv-on-amber); font-weight: 600; }
.jk .c-tail { display: grid; grid-template-columns: 22px 1fr; gap: 6px; align-items: baseline; margin-top: 10px; padding: 8px 10px; border-radius: 9px; font-size: 13.5px; color: var(--cv-ink); background: var(--cv-hover); }
.jk .c-tail.c-next { box-shadow: inset 2px 0 0 var(--cv-faint); }
.jk .note { white-space: normal; max-height: none; }
.jk.static .k-send, .jk.static .k-bar .k-send { display: none; }
.jk .jk-frame { width: 100%; min-height: 120px; border: 0; border-radius: 6px; background: var(--cv-field); display: block; }
.jk .ba-pane .jk-frame { height: 100%; }
@keyframes jk-spin { to { transform: rotate(360deg); } }
@keyframes jk-beat { 0%, 100% { transform: scale(1); } 50% { transform: scale(.86); } }
`
