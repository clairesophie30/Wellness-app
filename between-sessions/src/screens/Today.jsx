import { useAppData } from "../data/AppDataProvider.jsx";
import { formatLongDay, todayKey } from "../data/dates.js";
import { checkInCount, commitmentCount, reachedOutCount } from "../data/stats.js";
import { useGremlin } from "../gremlin/useGremlin.js";
import Gremlin from "../gremlin/Gremlin.jsx";
import SpeechBubble from "../gremlin/SpeechBubble.jsx";
import RatingScale from "../components/RatingScale.jsx";
import { panelClass, textareaClass } from "../components/styles.js";

/** Which kind of line the gremlin says after a lightness rating. */
const contextForLightness = (value) =>
  value <= 4 ? "heavy-day" : value >= 8 ? "light-day" : "idle";

export default function Today() {
  const { data, today, setScale, patchToday, toggleCommitment } = useAppData();
  const gremlin = useGremlin();
  const commitments = data.commitments.filter((c) => !c.archived);
  const checkIns = checkInCount(data.days, 7);
  const reachOuts = reachedOutCount(data.days, 7);

  return (
    <main className="px-4 pb-24 pt-5">
      <header className="mb-1">
        <h1 className="text-[22px] font-semibold leading-tight">{formatLongDay(todayKey())}</h1>
      </header>

      <div className="mx-auto w-full max-w-[130px]">
        <Gremlin
          life={gremlin}
          hue={data.gremlin.appearance.hue}
          scale={data.gremlin.appearance.scale}
          name={data.gremlin.name}
        />
      </div>
      <SpeechBubble line={gremlin.line} />

      <section className={`mt-4 flex flex-col gap-5 ${panelClass}`}>
        <RatingScale
          label="How light does today feel?"
          lowLabel="heavy"
          highLabel="light"
          value={today.lightness}
          onChange={(value) => {
            setScale("lightness", value);
            gremlin.say(contextForLightness(value));
          }}
        />
        <RatingScale
          label="Energy"
          lowLabel="drained"
          highLabel="full"
          value={today.energy}
          onChange={(value) => setScale("energy", value)}
        />
      </section>

      <section className={`mt-4 ${panelClass}`}>
        <label htmlFor="note" className="text-sm text-muted">
          Anything you want to keep
        </label>
        <textarea
          id="note"
          rows={3}
          value={today.note ?? ""}
          onChange={(e) => patchToday({ note: e.target.value })}
          placeholder="a line about today, if you want one"
          className={textareaClass}
        />
        <label className="mt-2 flex items-center gap-2.5 text-sm text-muted">
          <input
            type="checkbox"
            checked={!!today.forTherapy}
            onChange={(e) => patchToday({ forTherapy: e.target.checked })}
            className="size-5 accent-[var(--accent)]"
          />
          Bring this to therapy
        </label>
      </section>

      {commitments.length > 0 && (
        <section className={`mt-4 ${panelClass}`}>
          <h2 className="text-sm text-muted">Today’s things</h2>
          <ul className="mt-2 flex flex-col">
            {commitments.map((commitment) => {
              const done = today.completed.includes(commitment.id);
              const count = commitmentCount(data.days, commitment.id, 7);
              return (
                <li key={commitment.id}>
                  <button
                    type="button"
                    onClick={() => toggleCommitment(commitment.id)}
                    aria-pressed={done}
                    className="flex w-full items-center gap-3 py-2.5 text-left touch-manipulation"
                  >
                    <span
                      aria-hidden
                      className={[
                        "grid size-6 shrink-0 place-items-center rounded-lg border text-xs",
                        done ? "border-accent bg-accent text-bg" : "border-border bg-surface-2",
                      ].join(" ")}
                    >
                      {done ? "✓" : ""}
                    </span>
                    <span
                      className={["flex-1 text-[15px]", done ? "text-muted line-through" : "text-text"].join(" ")}
                    >
                      {commitment.label}
                    </span>
                    <span className="text-xs tabular-nums text-muted">{count}/7</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <p className="mt-5 text-center text-sm leading-relaxed text-muted">
        You checked in on {checkIns} of the last 7 days.
        {reachOuts > 0 && (
          <>
            <br />
            You reached out to someone on {reachOuts} of them.
          </>
        )}
      </p>
    </main>
  );
}
