/*
 * Commands of the guided tour: it drives the demo (jump to an exercise, play a tutor case, send a sample
 * answer, draft a report-card comment) through this bus rather than through props threaded everywhere.
 */
export type Command =
  | { type: "student:goto"; index: number }
  | { type: "tutor:open" }
  | { type: "tutor:close" }
  | { type: "tutor:play"; id: string }
  | { type: "grader:submit"; id: string }
  | { type: "teacher:draft" };

type Listener = (c: Command) => void;
const listeners = new Set<Listener>();

export function emit(c: Command): void {
  for (const l of listeners) l(c);
}

export function listen(l: Listener): () => void {
  listeners.add(l);
  return () => listeners.delete(l);
}
