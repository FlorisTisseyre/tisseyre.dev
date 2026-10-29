/*
 * The demo has no routes of its own: tanpi's links ("/prof/eleve/…", "/prof") move a small in-memory
 * path that the demo shell reads. `next/link` and `next/navigation` are shimmed onto it.
 */
type Listener = () => void;

let path = "/";
const listeners = new Set<Listener>();

export function getDemoPath(): string {
  return path;
}

export function navigateDemo(next: string): void {
  if (next === path) return;
  path = next;
  for (const l of listeners) l();
}

export function subscribeDemoPath(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
