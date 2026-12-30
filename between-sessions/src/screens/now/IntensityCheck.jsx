import { useState } from "react";
import { Link } from "react-router";
import { useAppData } from "../../data/AppDataProvider.jsx";
import { useGremlin } from "../../gremlin/useGremlin.js";
import Gremlin from "../../gremlin/Gremlin.jsx";
import BackLink from "../../components/BackLink.jsx";
import RatingScale from "../../components/RatingScale.jsx";
import { inputClass, panelClass, primaryButtonClass, secondaryButtonClass, textareaClass } from "../../components/styles.js";

/**
 * "How strong is this right now?" What comes next depends on the answer:
 *   7-10  regulate: only things to do. No questions, no writing.
 *   4-6   settle: a coping skill first, then name the feeling.
 *   1-3   name: give the feeling a name and sit with it.
 * After each skill the person rates again, and the new number decides.
 */
function stepFor(rating, hasUsedSkill) {
  if (rating >= 7) return "regulate";
  if (rating >= 4 && !hasUsedSkill) return "settle";
  return "name";
}

const quietLink = "self-center py-2 text-sm text-muted underline decoration-border";

function SkillList({ heading, intro, skills, onPick }) {
  return (
    <section>
      <h1 className="text-xl font-semibold">{heading}</h1>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{intro}</p>
      <div className="mt-4 flex flex-col gap-3">
        {skills.map((skill) => (
          <button
            key={skill.id}
            type="button"
            onClick={() => onPick(skill)}
            className="rounded-2xl border border-border bg-surface px-5 py-4 text-left text-lg text-text active:scale-[0.98] touch-manipulation"
          >
            {skill.label}
          </button>
        ))}
        {skills.length === 0 && (
          <p className="text-[15px] leading-relaxed text-muted">
            Nothing on this list yet. You can add what works for you in Settings.
          </p>
        )}
      </div>
    </section>
  );
}

export default function IntensityCheck() {
  const { data, today, patchToday } = useAppData();
  const life = useGremlin("in-now");
  const { gremlin } = data;

  const [step, setStep] = useState("rate"); // rate, regulate, settle, doing, name, done
  const [ratings, setRatings] = useState([]);
  const [skill, setSkill] = useState(null);
  const [usedSkill, setUsedSkill] = useState(false);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  const rate = (value) => {
    setRatings((all) => [...all, value]);
    setStep(stepFor(value, usedSkill));
  };

  const pickSkill = (picked) => {
    setSkill(picked);
    setStep("doing");
  };

  const checkAgain = () => {
    setUsedSkill(true);
    setStep("rate");
  };

  const keepFeeling = (event) => {
    event.preventDefault();
    if (!name.trim()) return;
    patchToday({
      feelings: [
        ...(today.feelings ?? []),
        {
          id: `feeling-${Date.now().toString(36)}`,
          createdAt: new Date().toISOString(),
          name: name.trim(),
          note: note.trim(),
          ratings,
        },
      ],
    });
    setSaved(true);
    setStep("done");
  };

  const first = ratings[0];
  const last = ratings[ratings.length - 1];
  const skillsFor = (tier) => data.strategies.filter((s) => s.tier === tier);

  return (
    <main className="flex min-h-dvh flex-col p-4 pb-24">
      <BackLink className="self-start" />
      <div className="mx-auto w-full max-w-[130px]">
        <Gremlin life={life} hue={gremlin.appearance.hue} scale={gremlin.appearance.scale} name={gremlin.name} />
      </div>

      <div className="mt-4 flex flex-col gap-4">
        {step === "rate" && (
          <section className={panelClass}>
            <RatingScale
              label={ratings.length ? "How strong is it now?" : "How strong is this right now?"}
              lowLabel="quiet"
              highLabel="overwhelming"
              onChange={rate}
            />
          </section>
        )}

        {step === "regulate" && (
          <>
            <SkillList
              heading="Let’s bring it down first"
              intro="Nothing to figure out right now. Pick one."
              skills={skillsFor("regulate")}
              onPick={pickSkill}
            />
            <Link to="/now/reach-out" className={quietLink}>
              or reach out to someone
            </Link>
          </>
        )}

        {step === "settle" && (
          <>
            <SkillList
              heading="Settle a little"
              intro="Try one of these, then see what the feeling is."
              skills={skillsFor("settle")}
              onPick={pickSkill}
            />
            <button type="button" onClick={() => setStep("name")} className={quietLink}>
              I’d rather name it now
            </button>
          </>
        )}

        {step === "doing" && (
          <section className="text-center">
            <h1 className="text-2xl font-semibold leading-snug">{skill.label}</h1>
            {skill.note && <p className="mt-3 text-[15px] leading-relaxed text-muted">{skill.note}</p>}
            <p className="mt-6 text-[15px] text-muted">Take your time. This will wait.</p>
            <button type="button" onClick={checkAgain} className={`mt-6 ${primaryButtonClass}`}>
              Check again
            </button>
            <button
              type="button"
              onClick={() => setStep(stepFor(last, false))}
              className={`mt-3 w-full ${secondaryButtonClass}`}
            >
              Pick something else
            </button>
          </section>
        )}

        {step === "name" && (
          <form onSubmit={keepFeeling} className={`flex flex-col gap-3 ${panelClass}`}>
            <h1 className="text-xl font-semibold">Who is this?</h1>
            <p className="text-[15px] leading-relaxed text-muted">
              Give the feeling a name. It can be a word, a creature, anything.
            </p>
            <label className="text-sm text-muted">
              Name
              <input value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
            </label>
            <label className="text-sm text-muted">
              What is it like? (optional)
              <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} className={textareaClass} />
            </label>
            <button type="submit" disabled={!name.trim()} className={primaryButtonClass}>
              Keep it
            </button>
            <button type="button" onClick={() => setStep("done")} className={quietLink}>
              not right now
            </button>
          </form>
        )}

        {step === "done" && (
          <section className="text-center">
            <h1 className="text-xl font-semibold">That’s enough noticing for now.</h1>
            {last < first && (
              <p className="mt-3 text-[15px] leading-relaxed text-text">
                It started at {first}. Now it’s at {last}.
              </p>
            )}
            {saved && <p className="mt-3 text-[15px] leading-relaxed text-muted">You can find {name.trim()} in today’s History.</p>}
            <Link to="/" className={`mt-6 block ${primaryButtonClass}`}>
              Back to the day
            </Link>
          </section>
        )}
      </div>
    </main>
  );
}
