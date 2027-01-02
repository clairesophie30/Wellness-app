import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { useAppData } from "../../data/AppDataProvider.jsx";
import { levelForRating, withAnimalLevel } from "../../data/rocks.js";
import { useGremlin } from "../../gremlin/useGremlin.js";
import Gremlin from "../../gremlin/Gremlin.jsx";
import Animal from "../../box/Animal.jsx";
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

/** Shows the animal as it was at the start, then as it is now. */
function SettlingAnimal({ species, from, to }) {
  const [rating, setRating] = useState(from);
  useEffect(() => {
    const id = window.setTimeout(() => setRating(to), 1800);
    return () => window.clearTimeout(id);
  }, [to]);
  return (
    <div className="mb-3 flex h-20 items-end justify-center">
      <Animal species={species} level={levelForRating(rating)} />
    </div>
  );
}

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
  const { data, update, today, patchToday } = useAppData();
  const life = useGremlin("in-now");
  const { gremlin } = data;

  // ?start=skills goes straight to the calming skills, with no rating first.
  const [params] = useSearchParams();
  const [step, setStep] = useState(params.get("start") === "skills" ? "regulate" : "rate"); // rate, regulate, settle, doing, name, done
  const [ratings, setRatings] = useState([]);
  const [skill, setSkill] = useState(null);
  const [skillStep, setSkillStep] = useState("regulate"); // which list the skill came from
  const [usedSkill, setUsedSkill] = useState(false);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [animalId, setAnimalId] = useState(null);
  const [saved, setSaved] = useState(false);

  const rate = (value) => {
    setRatings((all) => [...all, value]);
    setStep(stepFor(value, usedSkill));
  };

  const pickSkill = (picked) => {
    setSkill(picked);
    setSkillStep(step);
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
          ...(animalId ? { animalId } : {}),
          ratings,
        },
      ],
    });
    if (animalId) {
      update((d) => {
        d.animals = withAnimalLevel(d.animals, animalId, levelForRating(ratings.at(-1)));
      });
    }
    setSaved(true);
    setStep("done");
  };

  // Choosing an animal fills in its name, unless the person typed their own.
  const chooseAnimal = (animal) => {
    const previous = data.animals.find((a) => a.id === animalId);
    const next = animal.id === animalId ? null : animal;
    if (!name.trim() || name === previous?.name) setName(next?.name ?? "");
    setAnimalId(next?.id ?? null);
  };
  const animal = data.animals.find((a) => a.id === animalId);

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
              onClick={() => setStep(skillStep)}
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
              Is it one you know? If not, give it any name you like.
            </p>
            {data.animals.length > 0 && (
              <div className="flex flex-wrap gap-2" role="group" aria-label="Is it one you know?">
                {data.animals.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    aria-pressed={a.id === animalId}
                    onClick={() => chooseAnimal(a)}
                    className={`flex-1 rounded-xl border px-3 pb-2 pt-3 text-sm ${a.id === animalId ? "border-accent bg-accent-soft text-text" : "border-border bg-surface-2 text-muted"}`}
                  >
                    <span className="flex h-16 items-end justify-center">
                      <Animal species={a.species} />
                    </span>
                    <span className="mt-1 block">{a.feeling}</span>
                  </button>
                ))}
              </div>
            )}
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
            {saved && animal && <SettlingAnimal species={animal.species} from={first} to={last} />}
            <h1 className="text-xl font-semibold">That’s enough noticing for now.</h1>
            {last < first && (
              <p className="mt-3 text-[15px] leading-relaxed text-text">
                It started at {first}. Now it’s at {last}.
              </p>
            )}
            {saved && <p className="mt-3 text-[15px] leading-relaxed text-muted">There’s a new rock in the box.</p>}
            <Link to="/" className={`mt-6 block ${primaryButtonClass}`}>
              Back to the day
            </Link>
            {saved && (
              <Link to="/gremlin" className="mt-4 inline-block text-sm text-muted underline decoration-border">
                see the box
              </Link>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
