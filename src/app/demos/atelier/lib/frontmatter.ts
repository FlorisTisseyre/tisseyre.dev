/** `---` front matter with one `key: value` per line (values optionally quoted), then the Markdown body. */
export function splitFrontmatter(source: string): { data: Record<string, string>; body: string } {
  const text = source.replace(/\r\n?/g, "\n");
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(text);
  if (!m) return { data: {}, body: text.trim() };
  const data: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const kv = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line);
    if (!kv) continue;
    let value = kv[2].trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
    data[kv[1]] = value.replace(/\\"/g, '"');
  }
  return { data, body: text.slice(m[0].length).trim() };
}

/** A chapter file's title and body (what the history diffs). */
export function chapterText(source: string): { title: string; body: string } {
  const { data, body } = splitFrontmatter(source);
  return { title: data.title ?? "", body };
}
