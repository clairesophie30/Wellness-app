import { useAppData } from "../data/AppDataProvider.jsx";
import { formatLongDay, lastNDays, todayKey } from "../data/dates.js";
import { checkInCount, reachedOutCount, scaleAverage } from "../data/stats.js";

const DAYS_SHOWN = 14;

/** Just the weekday part, e.g. "Tuesday". */
const weekdayOnly = (key) => formatLongDay(key).split(",")[0] ?? formatLongDay(key);

export default function History() {
  const { data } = useAppData();
  const days = lastNDays(DAYS_SHOWN);
  const checkIns = checkInCount(data.days, 7);
  const reachOuts = reachedOutCount(data.days, 7);
  const lightAvg = scaleAverage(data.days, "lightness", 7);
  const energyAvg = scaleAverage(data.days, "energy", 7);

  return (
    <main className="p-4 pb-24">
      <h1 className="text-xl font-semibold">Log</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        You checked in on {checkIns} of the last 7 days.
        {reachOuts > 0 && (
          <>
            <br />
            You reached out to someone on {reachOuts} of them.
          </>
        )}
      </p>
      <div className="mt-2 flex gap-4 text-xs text-muted">
        {lightAvg != null && <span>light ≈ {lightAvg.toFixed(1)}/10</span>}
        {energyAvg != null && <span>energy ≈ {energyAvg.toFixed(1)}/10</span>}
      </div>

      <ul className="mt-4 flex flex-col gap-2">
        {days.map((key) => {
          const day = data.days[key];
          if (!day) {
            return (
              <li key={key} className="rounded-xl border border-border/60 bg-surface/40 px-4 py-3">
                <p className="text-sm text-muted">{weekdayOnly(key)}</p>
                <p className="mt-0.5 text-xs text-muted/70">no check-in</p>
              </li>
            );
          }
          const done = day.completed
            .map((id) => data.commitments.find((c) => c.id === id)?.label)
            .filter(Boolean);
          return (
            <li key={key} className="rounded-xl border border-border bg-surface px-4 py-3">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-sm font-medium text-text">{weekdayOnly(key)}</p>
                {key === todayKey() && <span className="text-xs text-accent">today</span>}
              </div>
              <p className="mt-1 text-xs text-muted">
                light {day.lightness ?? "—"}/10 · energy {day.energy ?? "—"}/10
              </p>
              {day.reachedOut && <p className="mt-1 text-xs font-medium text-warm">reached out ✓</p>}
              {done.length > 0 && <p className="mt-1 text-xs text-muted">{done.join(" · ")}</p>}
              {day.note && <p className="mt-2 text-sm leading-relaxed text-text">{day.note}</p>}
            </li>
          );
        })}
      </ul>
    </main>
  );
}
