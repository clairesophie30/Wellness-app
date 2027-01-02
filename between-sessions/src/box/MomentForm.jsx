import { useState } from "react";
import { todayKey } from "../data/dates.js";
import { MOMENT_DETAILS } from "../data/moments.js";
import { inputClass, panelClass, primaryButtonClass, secondaryButtonClass, textareaClass } from "../components/styles.js";

const WHEN = [
  { id: "today", label: "Today" },
  { id: "day", label: "Another day" },
  { id: "loose", label: "Not sure" },
];

/** Keep a good or ordinary moment. Everything is optional except having something. */
export default function MomentForm({ moment, onSave, onCancel }) {
  const [text, setText] = useState(moment?.text ?? "");
  const [details, setDetails] = useState(moment?.details ?? {});
  const [open, setOpen] = useState(() => MOMENT_DETAILS.filter(({ key }) => moment?.details[key]).map(({ key }) => key));
  const [when, setWhen] = useState(moment?.date ? "day" : moment ? "loose" : "today");
  const [date, setDate] = useState(moment?.date ?? "");
  const [looseDate, setLooseDate] = useState(moment?.looseDate ?? "");

  const hasSomething = text.trim() || Object.values(details).some((value) => value?.trim());

  const save = (event) => {
    event.preventDefault();
    if (!hasSomething) return;
    onSave({
      text: text.trim(),
      details: Object.fromEntries(Object.entries(details).map(([key, value]) => [key, value.trim()]).filter(([, value]) => value)),
      date: when === "today" ? todayKey() : when === "day" && date ? date : null,
      looseDate: when === "loose" ? looseDate.trim() : "",
    });
  };

  return (
    <form onSubmit={save} className={`mt-4 flex flex-col gap-4 ${panelClass}`}>
      <label className="text-sm text-muted">
        What happened?
        <textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="as much or as little as you want" className={textareaClass} />
      </label>

      {open.map((key) => (
        <label key={key} className="text-sm text-muted">
          {MOMENT_DETAILS.find((d) => d.key === key).label}
          <input value={details[key] ?? ""} onChange={(e) => setDetails((d) => ({ ...d, [key]: e.target.value }))} className={inputClass} />
        </label>
      ))}
      {open.length < MOMENT_DETAILS.length && (
        <div>
          <p className="text-sm text-muted">Add a detail, if it helps</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {MOMENT_DETAILS.filter(({ key }) => !open.includes(key)).map(({ key, label }) => (
              <button
                key={key}
                type="button"
                onClick={() => setOpen((keys) => [...keys, key])}
                className="rounded-full border border-border bg-surface-2 px-3.5 py-2 text-sm text-accent touch-manipulation"
              >
                + {label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <p id="moment-when" className="text-sm text-muted">
          When was it?
        </p>
        <div role="radiogroup" aria-labelledby="moment-when" className="mt-2 flex gap-2">
          {WHEN.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={when === id}
              onClick={() => setWhen(id)}
              className={`flex-1 rounded-xl border px-2 py-2.5 text-sm touch-manipulation ${when === id ? "border-accent bg-accent-soft text-text" : "border-border bg-surface-2 text-muted"}`}
            >
              {label}
            </button>
          ))}
        </div>
        {when === "day" && (
          <input type="date" aria-label="The day it happened" max={todayKey()} value={date} onChange={(e) => setDate(e.target.value)} className={`${inputClass} mt-2`} />
        )}
        {when === "loose" && (
          <input aria-label="Roughly when" placeholder="like “freshman year,” or leave it blank" value={looseDate} onChange={(e) => setLooseDate(e.target.value)} className={`${inputClass} mt-2 placeholder:text-muted`} />
        )}
      </div>

      <div className="flex gap-3">
        <button type="submit" disabled={!hasSomething} className={primaryButtonClass}>
          Keep it
        </button>
        <button type="button" onClick={onCancel} className={`w-full ${secondaryButtonClass}`}>
          Cancel
        </button>
      </div>
    </form>
  );
}
