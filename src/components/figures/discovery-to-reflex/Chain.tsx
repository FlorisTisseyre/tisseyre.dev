import { Frame, fig } from "../Frame";
import s from "./Chain.module.css";

type Step = { title: string; body: string; example: string };

/** Six steps from a discovery to a reflex, three by three (one column on a phone), and the way back to the start. */
export function Chain({ steps, loop, caption }: { steps: Step[]; loop: string; caption?: string }) {
  return (
    <Frame caption={caption}>
      <ol className={s.chain}>
        {steps.map((step, i) => (
          <li key={step.title} className={s.step}>
            <span className={`${fig.mono} ${s.n}`}>{i + 1}</span>
            <span className={s.title}>{step.title}</span>
            <span className={s.body}>{step.body}</span>
            <span className={s.example}>{step.example}</span>
          </li>
        ))}
      </ol>
      <p className={s.loop}>
        <svg viewBox="0 0 24 24" aria-hidden="true" className={s.loopIcon}>
          <path d="M20 12a8 8 0 1 1-2.34-5.66M20 4v4.5h-4.5" />
        </svg>
        {loop}
      </p>
    </Frame>
  );
}
