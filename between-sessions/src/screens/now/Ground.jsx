import { useState } from "react";
import BackLink from "../../components/BackLink.jsx";

// 5-4-3-2-1 grounding.
const STEPS = [
  { count: 5, sense: "see", thing: "things you can see" },
  { count: 4, sense: "touch", thing: "things you can touch" },
  { count: 3, sense: "hear", thing: "things you can hear" },
  { count: 2, sense: "smell", thing: "things you can smell" },
  { count: 1, sense: "taste", thing: "thing you can taste" },
];

export default function Ground() {
  const [step, setStep] = useState(0);
  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  return (
    <main className="flex min-h-dvh flex-col p-4 pb-24">
      <BackLink className="self-start" />
      <button
        type="button"
        onClick={() => setStep((s) => Math.min(s + 1, STEPS.length - 1))}
        className="mt-2 flex flex-1 flex-col items-center justify-center text-center touch-manipulation"
      >
        <p className="text-[80px] font-semibold leading-none text-accent tabular-nums">{current.count}</p>
        <p className="mt-4 max-w-xs text-lg leading-relaxed text-text">{current.thing}</p>
        <p className="mt-10 text-xs text-muted">{isLast ? "that’s the whole thing" : "tap anywhere for the next one"}</p>
      </button>
      <p className="pb-2 text-center text-xs text-muted tabular-nums" aria-hidden>
        {step + 1} / {STEPS.length}
      </p>
    </main>
  );
}
