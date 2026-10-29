import { Frame, fig } from "../Frame";
import s from "./CareerTimeline.module.css";

type Step = { year: string; role: string; means: string };

/** The job that stays (four verbs) above the means that change, 2005 to now. Words come from the MDX. */
export function CareerTimeline({
  constant,
  verbs,
  meansLabel,
  steps,
  caption,
}: {
  constant: string;
  verbs: string[];
  meansLabel: string;
  steps: Step[];
  caption?: string;
}) {
  return (
    <Frame caption={caption}>
      <p className={fig.label}>{constant}</p>
      <ol className={s.verbs}>
        {verbs.map((v, i) => (
          <li key={v} className={s.verb}>
            <span className={s.pill}>{v}</span>
            {i < verbs.length - 1 && (
              <svg className={s.arrow} viewBox="0 0 20 12" aria-hidden="true">
                <path d="M1 6h16m-5-5 5 5-5 5" />
              </svg>
            )}
          </li>
        ))}
      </ol>
      <hr className={s.rule} />
      <p className={fig.label}>{meansLabel}</p>
      <ol className={s.steps}>
        {steps.map((step, i) => (
          <li key={step.year} className={`${s.step} ${i === steps.length - 1 ? s.last : ""}`}>
            <span className={`${fig.mono} ${s.year}`}>{step.year}</span>
            <span className={s.dot} aria-hidden="true" />
            <span className={s.text}>
              <span className={s.role}>{step.role}</span>
              <span className={s.means}>{step.means}</span>
            </span>
          </li>
        ))}
      </ol>
    </Frame>
  );
}
