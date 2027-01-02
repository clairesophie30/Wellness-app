import { useAppData } from "../data/AppDataProvider.jsx";
import { toDayKey, todayKey } from "../data/dates.js";
import { panelClass } from "./styles.js";

/**
 * One-time things to do. They wait on Today without a date or a count. Ticked
 * ones stay crossed out until tomorrow, and any can be let go.
 */
export default function NextSteps() {
  const { data, update } = useAppData();
  const showing = data.nextSteps.filter((s) => !s.doneAt || toDayKey(new Date(s.doneAt)) === todayKey());
  if (showing.length === 0) return null;

  const toggle = (id) =>
    update((d) => {
      d.nextSteps = d.nextSteps.map((s) => (s.id === id ? { ...s, doneAt: s.doneAt ? null : new Date().toISOString() } : s));
    });
  const letGo = (id) =>
    update((d) => {
      d.nextSteps = d.nextSteps.filter((s) => s.id !== id);
    });

  return (
    <section className={`mt-4 ${panelClass}`}>
      <h2 className="text-sm text-muted">Next steps</h2>
      <ul className="mt-2 flex flex-col">
        {showing.map(({ id, text, doneAt }) => (
          <li key={id} className="flex items-center gap-3">
            <button type="button" onClick={() => toggle(id)} aria-pressed={!!doneAt} className="flex min-w-0 flex-1 items-center gap-3 py-2.5 text-left touch-manipulation">
              <span
                aria-hidden
                className={`grid size-6 shrink-0 place-items-center rounded-lg border text-xs ${doneAt ? "border-accent bg-accent text-bg" : "border-border bg-surface-2"}`}
              >
                {doneAt ? "✓" : ""}
              </span>
              <span className={`min-w-0 break-words text-[15px] ${doneAt ? "text-muted line-through" : "text-text"}`}>{text}</span>
            </button>
            {!doneAt && (
              <button type="button" onClick={() => letGo(id)} aria-label={`Let go of ${text}`} className="shrink-0 py-2 text-xs text-muted underline decoration-border">
                let go
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
