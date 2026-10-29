/** "Walk into {name}" + { name: "Jarvis" } → "Walk into Jarvis". An unknown {slot} is left as is. Client-safe. */
export function fmt(text: string, vars: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (all, key: string) => (key in vars ? String(vars[key]) : all));
}
