import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useAppData } from "../../data/AppDataProvider.jsx";
import BackLink from "../../components/BackLink.jsx";
import { inputClass, panelClass, primaryButtonClass, secondaryButtonClass } from "../../components/styles.js";

const quietLink = "text-sm text-muted underline decoration-border";

// Each step sees the thought from a little further away. The words never say
// the thought is false, only that it's a thought.
const STEPS = [
  { lead: "", size: 28, opacity: 1, next: "Step back a little" },
  { lead: "I’m having the thought that…", size: 22, opacity: 0.85, next: "A little more" },
  { lead: "I notice I’m having the thought that…", size: 17, opacity: 0.65, next: "Set it down" },
];

/**
 * Setting a worry down. The worry lives only in this screen's memory: it is
 * never saved, and it's cleared as soon as it's set down.
 */
export default function SetWorryDown() {
  const { update } = useAppData();
  const [worry, setWorry] = useState("");
  const [step, setStep] = useState("write"); // write, 0, 1, 2, down, todo, kept
  const [todo, setTodo] = useState("");

  const advance = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
      return;
    }
    setWorry("");
    setStep("down");
  };

  const keepNextStep = (event) => {
    event.preventDefault();
    const text = todo.trim();
    if (!text) return;
    update((d) => {
      d.nextSteps = [...d.nextSteps, { id: `step-${Date.now().toString(36)}`, text, createdAt: new Date().toISOString(), doneAt: null }];
    });
    setStep("kept");
  };

  // Keep keyboard and screen reader users with the words as they change.
  const heading = useRef(null);
  useEffect(() => {
    if (step !== "write" && step !== "todo") heading.current?.focus({ preventScroll: true });
  }, [step]);

  return (
    <main className="flex min-h-dvh flex-col p-4 pb-24">
      <BackLink className="self-start" />

      {step === "write" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (worry.trim()) setStep(0);
          }}
          className="mt-10 flex flex-col"
        >
          <label className="text-2xl font-semibold">
            What is my mind saying?
            <textarea rows={3} maxLength={240} value={worry} onChange={(e) => setWorry(e.target.value)} className={`${inputClass} mt-4 resize-none text-base font-normal`} />
          </label>
          <p className="mt-2 text-[13px] text-muted">This isn’t saved anywhere.</p>
          <button type="submit" disabled={!worry.trim()} className={`mt-5 ${primaryButtonClass}`}>
            Look at it
          </button>
          <div className="mt-10 text-center">
            <p className="text-sm text-muted">If it’s really strong right now</p>
            <div className="mt-2 flex justify-center gap-6">
              <Link to="/now/sit" className={`py-2 ${quietLink}`}>
                sit with it
              </Link>
              <Link to="/now/check?start=skills" className={`py-2 ${quietLink}`}>
                calming skills
              </Link>
            </div>
          </div>
        </form>
      )}

      {typeof step === "number" && (
        <>
          <div ref={heading} tabIndex={-1} className="flex flex-1 flex-col items-center justify-center text-center outline-none">
            <p className="min-h-7 text-lg text-accent">{STEPS[step].lead}</p>
            <p className="worry-words mt-2 w-full max-w-sm whitespace-pre-line break-words leading-snug" style={{ fontSize: STEPS[step].size, opacity: STEPS[step].opacity }}>
              {worry.trim()}
            </p>
          </div>
          <button type="button" onClick={advance} className={`mb-4 w-full ${secondaryButtonClass}`}>
            {STEPS[step].next}
          </button>
        </>
      )}

      {step === "down" && (
        <section className="flex flex-1 flex-col items-center justify-center text-center">
          <h1 ref={heading} tabIndex={-1} className="max-w-xs text-2xl font-semibold leading-snug outline-none">
            A thought can be loud and still be a thought.
          </h1>
          <Link to="/" className={`mt-8 block max-w-xs ${primaryButtonClass}`}>
            Back to the day
          </Link>
          <button type="button" onClick={() => setStep("todo")} className={`mt-5 py-2 ${quietLink}`}>
            there’s something I need to do
          </button>
        </section>
      )}

      {step === "todo" && (
        <form onSubmit={keepNextStep} className={`mt-10 flex flex-col gap-4 ${panelClass}`}>
          <label className="text-lg font-semibold">
            What’s one next step?
            <input autoFocus value={todo} onChange={(e) => setTodo(e.target.value)} placeholder="the smallest one that counts" className={`${inputClass} mt-3 text-base font-normal placeholder:text-muted`} />
          </label>
          <button type="submit" disabled={!todo.trim()} className={primaryButtonClass}>
            Put it on Today
          </button>
          <button type="button" onClick={() => setStep("down")} className={`self-center py-1 ${quietLink}`}>
            never mind
          </button>
        </form>
      )}

      {step === "kept" && (
        <section className="flex flex-1 flex-col items-center justify-center text-center">
          <h1 ref={heading} tabIndex={-1} className="text-2xl font-semibold outline-none">
            It’s on Today.
          </h1>
          <p className="mt-3 text-[15px] text-muted">I don’t have to hold it in my head.</p>
          <Link to="/" className={`mt-8 block max-w-xs ${primaryButtonClass}`}>
            Back to the day
          </Link>
        </section>
      )}
    </main>
  );
}
