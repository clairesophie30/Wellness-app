import { useEffect, useRef } from "react";
import { formatShortTimestamp } from "../data/dates.js";
import { panelClass } from "../components/styles.js";

const LEVELS = [
  { id: "quiet", label: "Quiet" },
  { id: "medium", label: "Stirring" },
  { id: "strong", label: "Strong" },
];

/** An animal's panel: how it is right now, and the pebbles that belong to it. */
export default function AnimalDetails({ animal, level, rocks, onLevel, onSelectRock, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, []);

  return (
    <section ref={ref} className={`mt-4 scroll-mb-36 ${panelClass}`}>
      <p className="text-xs text-muted">{animal.feeling}</p>
      <h2 className="mt-1 break-words text-lg font-semibold">{animal.name}</h2>

      <div role="radiogroup" aria-label={`How is ${animal.feeling} right now?`} className="mt-3 flex gap-2">
        {LEVELS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={level === id}
            onClick={() => onLevel(id)}
            className={`flex-1 rounded-xl border px-2 py-2.5 text-sm touch-manipulation ${level === id ? "border-accent bg-accent-soft text-text" : "border-border bg-surface-2 text-muted"}`}
          >
            {label}
          </button>
        ))}
      </div>

      {rocks.length > 0 && (
        <ul className="mt-3 flex flex-col">
          {rocks.map((rock) => (
            <li key={rock.id}>
              <button type="button" onClick={() => onSelectRock(rock)} className="py-1.5 text-left text-[15px] text-accent">
                {rock.title} <span className="text-xs text-muted">{formatShortTimestamp(rock.when)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <button type="button" onClick={onClose} className="mt-3 text-sm text-muted underline decoration-border">
        let it be
      </button>
    </section>
  );
}
