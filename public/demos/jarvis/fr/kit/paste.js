// Snapshot of jarvis tools/board-cli/kit/paste.js @ 39e5c46 (comments removed, UI in French, as in Jarvis), by src/demos/jarvis/_snapshot/snapshot.mjs: do not edit.
const TOKEN = /\[image: ([^\]\s]+\/paste\/([0-9a-f]{16}\.(?:png|jpg|gif|webp)))\]/g
const isField = (el) => el instanceof HTMLTextAreaElement || (el instanceof HTMLInputElement && /^(text|search|)$/.test(el.type))
const strips = new Map()

async function upload(file) {
  const r = await fetch('_api/paste', { method: 'POST', headers: { 'content-type': file.type }, body: file })
  const data = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(data.error || `HTTP ${r.status}`)
  return data.path
}

function insert(field, text) {
  const v = field.value, a = field.selectionStart ?? v.length, b = field.selectionEnd ?? a
  const before = a > 0 && !/\s$/.test(v.slice(0, a)) ? ' ' : '', after = b < v.length && !/^\s/.test(v.slice(b)) ? ' ' : ''
  field.value = v.slice(0, a) + before + text + after + v.slice(b)
  const at = a + before.length + text.length + after.length
  field.setSelectionRange?.(at, at)
  field.dispatchEvent(new Event('input', { bubbles: true }))
}

function render(field) {
  const found = [...field.value.matchAll(TOKEN)]
  let strip = strips.get(field)
  if (!found.length || !field.isConnected) { strip?.remove(); strips.delete(field); return }
  if (!strip || !strip.isConnected) {
    strip = document.createElement('div')
    strip.className = 'k-pastes'
    field.after(strip)
    strips.set(field, strip)
  }
  const key = found.map((m) => m[2]).join(',')
  if (strip.dataset.key === key) return
  strip.dataset.key = key
  strip.replaceChildren(...found.map((m) => {
    const box = document.createElement('span')
    box.className = 'k-paste'
    const img = document.createElement('img')
    img.src = `_api/paste/${m[2]}`
    img.alt = 'capture collée'
    img.title = m[1]
    img.onclick = (e) => { e.stopPropagation(); window.open(img.src, '_blank') }
    const x = document.createElement('button')
    x.type = 'button'
    x.textContent = '×'
    x.title = 'Retirer cette image'
    x.onclick = (e) => {
      e.stopPropagation()
      field.value = field.value.replace(m[0], '').replace(/ {2,}/g, ' ').trim()
      field.dispatchEvent(new Event('input', { bubbles: true }))
      field.focus()
    }
    box.append(img, x)
    return box
  }))
}

async function take(field, files, toast) {
  for (const f of files) {
    try { insert(field, `[image: ${await upload(f)}]`) } catch (e) { toast?.(`Image non collée : ${e.message}`, 'critical', 8000) }
  }
}
const images = (list) => [...(list || [])].filter((f) => f.type?.startsWith('image/'))

export function installPaste({ toast } = {}) {
  document.addEventListener('paste', (e) => {
    if (!isField(e.target) || e.target.readOnly) return
    const files = images([...(e.clipboardData?.items || [])].filter((i) => i.kind === 'file').map((i) => i.getAsFile()))
    if (!files.length) return
    e.preventDefault()
    take(e.target, files, toast)
  }, true)
  document.addEventListener('dragover', (e) => { if (isField(e.target) && [...(e.dataTransfer?.items || [])].some((i) => i.kind === 'file')) e.preventDefault() }, true)
  document.addEventListener('drop', (e) => {
    if (!isField(e.target)) return
    const files = images(e.dataTransfer?.files)
    if (!files.length) return
    e.preventDefault()
    take(e.target, files, toast)
  }, true)
  document.addEventListener('input', (e) => { if (isField(e.target)) render(e.target) }, true)

  setInterval(() => { for (const f of strips.keys()) render(f) }, 800)
}

export const CSS = `
.k-pastes { display: flex; flex-wrap: wrap; gap: 6px; margin: 6px 0; }
.k-paste { position: relative; display: inline-block; }
.k-paste img { display: block; height: 56px; max-width: 120px; object-fit: cover; border-radius: 6px; border: 1px solid var(--line, #8884); cursor: zoom-in; }
.k-paste button { position: absolute; top: -6px; right: -6px; width: 18px; height: 18px; padding: 0; border-radius: 50%; border: 0;
  background: var(--fg, #222); color: var(--bg, #fff); font-size: 12px; line-height: 18px; cursor: pointer; }
`
