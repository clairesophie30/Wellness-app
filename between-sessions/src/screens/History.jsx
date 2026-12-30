import { useAppData } from "../data/AppDataProvider.jsx";
import { formatShortDay, lastNDays, todayKey } from "../data/dates.js";
import { hasEntry } from "../data/stats.js";

const DAYS_SHOWN = 14;

export default function History() {
  const { data } = useAppData();
  // Only days with something in them: gaps are not shown or counted.
  const days = lastNDays(DAYS_SHOWN).filter((key) => hasEntry(data.days[key]));

  return (
    <main className="p-4 pb-24">
      <h1 className="text-xl font-semibold">Log</h1>
      {days.length === 0 && (
        <p className="mt-4 text-sm leading-relaxed text-muted">Anything you keep on Today will be here to look back on.</p>
      )}

      <ul className="mt-4 flex flex-col gap-2">
        {days.map((key) => {
          const day = data.days[key];
          const done = day.completed
            .map((id) => data.commitments.find((c) => c.id === id)?.label)
            .filter(Boolean);
          return (
            <li key={key} className="rounded-xl border border-border bg-surface px-4 py-3">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-sm font-medium text-text">{formatShortDay(key)}</p>
                {key === todayKey() && <span className="text-xs text-accent">today</span>}
              </div>
              <p className="mt-1 text-xs text-muted">
                light {day.lightness ?? "—"}/10 · energy {day.energy ?? "—"}/10
              </p>
              {day.reachedOut && <p className="mt-1 text-xs font-medium text-warm">reached out ✓</p>}
              {done.length > 0 && <p className="mt-1 text-xs text-muted">{done.join(" · ")}</p>}
              {day.feelings?.map((feeling) => (
                <p key={feeling.id} className="mt-2 text-sm leading-relaxed text-text">
                  <span className="font-medium text-accent">{feeling.name}</span>
                  {feeling.note && ` — ${feeling.note}`}
                </p>
              ))}
              {day.note && <p className="mt-2 text-sm leading-relaxed text-text">{day.note}</p>}
            </li>
          );
        })}
      </ul>
    </main>
  );
}
