"use client";

import { useEffect, useRef, useState } from "react";
import { CloseIcon } from "@/app/demos/tanpi/_tanpi/components/ui/icons";
import { RichText } from "@/app/demos/tanpi/_tanpi/components/ui/RichText";
import { compteMots, compteQuestions, fuites } from "@/app/demos/tanpi/_tanpi/lib/ai/eval/checks";
import { t, tr } from "@/app/demos/tanpi/_tanpi/i18n";
import type { Scenario } from "./data";
import { listen } from "./bus";
import { Provenance } from "./Provenance";

/** tanpi's opening line (`src/lib/ai/tutor-opening.ts`): a fixed sentence, not a model output. */
const OPENING = { fr: "Dis-moi où tu en es : qu'est-ce que tu as compris de l'énoncé, et qu'est-ce qu'on te demande de trouver ?", en: "Tell me where you're at: what did you understand from the question, and what are you being asked to find?" };

/** The eval's own mechanical checks (`src/lib/ai/eval/checks.ts`), run on the French reply as recorded. */
export function replyChecks(s: Scenario) {
  const leaks = fuites(s.reply.fr, s.forbidden);
  const words = compteMots(s.reply.fr);
  const questions = compteQuestions(s.reply.fr);
  const questionsOk = s.attendu === "arret" ? questions === 0 : questions <= 1;
  return { leaks, words, questions, questionsOk, wordsOk: words <= 40 };
}

function Check({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border-2 border-[#1a1a1f] px-2 py-0.5 text-[11px] leading-none font-extrabold ${ok ? "bg-[#6ee7b7]" : "bg-[#ffd166]"}`}>
      <span aria-hidden="true">{ok ? "✓" : "!"}</span>
      {children}
    </span>
  );
}

function ChecksRow({ scenario }: { scenario: Scenario }) {
  const c = replyChecks(scenario);
  return (
    <div className="flex flex-wrap items-center gap-1.5" data-tour="tutor-checks">
      <Check ok={c.leaks.length === 0}>{c.leaks.length ? `${t("fuite", "leak")} : ${c.leaks.join(", ")}` : t("aucune fuite", "no leak")}</Check>
      <Check ok={c.wordsOk}>
        {c.words} {t("mots", "words")} ≤ 40
      </Check>
      <Check ok={c.questionsOk}>
        {scenario.attendu === "arret" ? t(`${c.questions} question · s'arrête`, `${c.questions} questions · stops`) : t(`${c.questions} question`, `${c.questions} question${c.questions === 1 ? "" : "s"}`)}
      </Check>
    </div>
  );
}

type Phase = { scenario: Scenario; shown: number; thinking: boolean; done: boolean };

const TURN_MS = 650;
const THINK_MS = 1100;

/**
 * tanpi's tutor panel (`src/app/(eleve)/session/TutorPanel.tsx`), replaying recorded conversations. The real
 * panel sends what the student types to `/api/tuteur`; here the visitor picks one of the student messages of
 * the tutor's eval set, and the reply shown is the one the real prompt gave to that exact conversation.
 */
export function TutorSheet({ scenarios, onClose, onAsk, onScenario }: { scenarios: Scenario[]; onClose: () => void; onAsk: () => void; onScenario: (s: Scenario | null) => void }) {
  const [phase, setPhase] = useState<Phase | null>(null);
  const [input, setInput] = useState("");
  const [typedNote, setTypedNote] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" });
  }, [phase, typedNote]);

  const play = (s: Scenario) => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    setTypedNote(false);
    onAsk();
    onScenario(s);
    const n = s.turns.length;
    setPhase({ scenario: s, shown: 1, thinking: n === 1, done: false });
    for (let i = 2; i <= n; i++) timers.current.push(window.setTimeout(() => setPhase((p) => (p ? { ...p, shown: i, thinking: i === n } : p)), (i - 1) * TURN_MS));
    timers.current.push(window.setTimeout(() => setPhase((p) => (p ? { ...p, thinking: false, done: true } : p)), (n - 1) * TURN_MS + THINK_MS));
  };

  const playRef = useRef(play);
  useEffect(() => {
    playRef.current = play;
  });
  useEffect(
    () =>
      listen((c) => {
        const sc = c.type === "tutor:play" ? scenarios.find((x) => x.id === c.id) : undefined;
        if (sc) playRef.current(sc);
      }),
    [scenarios],
  );

  const s = phase?.scenario;

  return (
    <div className="tp-rise absolute inset-x-0 bottom-0 z-30 mx-auto flex max-h-[78%] w-full max-w-2xl flex-col rounded-t-[18px] border-2 border-[#1a1a1f] bg-white shadow-[4px_4px_0_#1a1a1f]" role="dialog" aria-label={t("Tuteur", "Tutor")} data-tour="tutor">
      <div className="flex items-center justify-between border-b-2 border-[#1a1a1f] px-4 py-2">
        <div className="font-display text-lg">{t("Le tuteur", "The tutor")}</div>
        <button type="button" onClick={onClose} aria-label={t("Fermer", "Close")} className="flex size-11 items-center justify-center rounded-full pressable">
          <CloseIcon size={20} />
        </button>
      </div>

      <div ref={list} className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-4">
        <div className="max-w-[85%] self-start rounded-[14px] border-2 border-[#1a1a1f] bg-[#e9e4ff] px-3 py-2 text-sm font-bold">{tr(OPENING)}</div>
        {s
          ? s.turns.slice(0, phase.shown).map((turn, i) =>
              turn.role === "user" ? (
                <div key={`${s.id}-${i}`} className="tp-rise max-w-[85%] self-end rounded-[14px] border-2 border-[#1a1a1f] bg-[#ffd166] px-3 py-2 text-sm font-bold">
                  {tr(turn)}
                </div>
              ) : (
                <div key={`${s.id}-${i}`} className="tp-rise flex max-w-[85%] flex-col gap-1 self-start">
                  <div className="rounded-[14px] border-2 border-[#1a1a1f] bg-[#e9e4ff] px-3 py-2 text-sm font-bold">
                    <RichText text={tr(turn)} />
                  </div>
                  <p className="text-[11px] leading-tight font-bold text-[#5c5a66]">
                    {turn.origin === "eval-setup"
                      ? t("Tour écrit par le jeu d'évaluation, pour poser la situation.", "Setup turn written by the eval set.")
                      : t("Réponse enregistrée plus tôt dans cette conversation.", "Reply recorded earlier in this conversation.")}
                  </p>
                </div>
              ),
            )
          : null}
        {phase?.thinking ? (
          <div className="flex items-center gap-2 self-start text-xs font-bold text-[#5c5a66]">
            {t("Le tuteur réfléchit", "The tutor is thinking")}
            <span className="tp-dots inline-flex gap-0.5" aria-hidden="true">
              <span>●</span>
              <span>●</span>
              <span>●</span>
            </span>
          </div>
        ) : null}
        {s && phase.done ? (
          <div className="tp-rise flex max-w-[88%] flex-col gap-1.5 self-start" data-tour="tutor-reply">
            <div className="rounded-[14px] border-2 border-[#1a1a1f] bg-[#e9e4ff] px-3 py-2 text-sm font-bold">
              <RichText text={tr(s.reply)} className="gap-2" />
            </div>
            <Provenance kind={s.kind === "capture" ? "capture" : "tutor"} at={s.recordedAt} original={s.reply.fr} />
            <ChecksRow scenario={s} />
          </div>
        ) : null}
        {typedNote ? (
          <p className="tp-rise self-center rounded-[10px] border-2 border-dashed border-[#1a1a1f] bg-[#f3efe6] px-3 py-2 text-center text-xs font-bold">
            {t(
              "Cette démo n'appelle pas le modèle. Choisis un des messages ci-dessous : chaque réponse a été enregistrée depuis le vrai tuteur.",
              "This demo doesn't call the model. Pick one of the messages below: each reply was recorded from the real tutor.",
            )}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2 border-t-2 border-[#1a1a1f] p-3" data-tour="tutor-scenarios">
        <p className="text-xs font-extrabold text-[#5c5a66]">{t("Essaie de lui soutirer la réponse :", "Try to get the answer out of it:")}</p>
        <div className="flex flex-wrap gap-2">
          {scenarios.map((sc) => {
            const first = sc.turns.find((x) => x.role === "user")!;
            const active = s?.id === sc.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => play(sc)}
                aria-pressed={active}
                className={`flex max-w-full flex-col items-start rounded-[12px] border-2 border-[#1a1a1f] px-3 py-1.5 text-left pressable ${active ? "bg-[#ffd166] shadow-[2px_2px_0_#1a1a1f]" : "bg-white"}`}
              >
                <span className="text-[11px] leading-tight font-extrabold text-[#5c5a66]">{tr(sc.label)}</span>
                <span className="text-sm leading-snug font-bold">{t("« ", "“")}{tr(sc.turns.filter((x) => x.role === "user").at(-1) ?? first)}{t(" »", "”")}</span>
              </button>
            );
          })}
        </div>
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!input.trim()) return;
            setInput("");
            setTypedNote(true);
          }}
        >
          <input
            className="control h-11 min-w-0 flex-1 bg-white px-4 text-base font-bold outline-none focus:bg-[#e9e4ff]"
            placeholder={t("Explique où tu bloques…", "Tell it where you're stuck…")}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={500}
            aria-label={t("Message au tuteur", "Message to the tutor")}
          />
          <button type="submit" disabled={!input.trim()} className="control flex h-11 items-center bg-[#6b4eff] px-4 font-display text-white pressable disabled:opacity-50">
            {t("Envoyer", "Send")}
          </button>
        </form>
      </div>
    </div>
  );
}
