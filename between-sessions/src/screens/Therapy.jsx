import { useState } from "react";
import { useAppData } from "../data/AppDataProvider.jsx";
import { formatShortDay, formatShortTimestamp } from "../data/dates.js";
import { panelClass, primaryButtonClass, textareaClass } from "../components/styles.js";

export default function Therapy() {
  const { data, update } = useAppData();
  const [draft, setDraft] = useState("");

  const keepNote = () => {
    const body = draft.trim();
    if (!body) return;
    update((d) => {
      d.therapyNotes = [
        ...d.therapyNotes,
        {
          id: `note-${Date.now().toString(36)}`,
          createdAt: new Date().toISOString(),
          body,
          source: "manual",
        },
      ];
    });
    setDraft("");
  };

  const toggleAddressed = (id) => {
    update((d) => {
      d.therapyNotes = d.therapyNotes.map((note) =>
        note.id === id ? { ...note, addressed: !note.addressed } : note,
      );
    });
  };

  const unflagDay = (key) => {
    update((d) => {
      const day = d.days[key];
      if (day) d.days = { ...d.days, [key]: { ...day, forTherapy: false } };
    });
  };

  // Today-screen notes with "Bring this to therapy" ticked, newest first.
  const fromCheckIns = Object.entries(data.days)
    .filter(([, day]) => day.forTherapy && (day.note ?? "").trim().length > 0)
    .sort(([a], [b]) => (a < b ? 1 : -1));
  const stillToSay = data.therapyNotes.filter((n) => !n.addressed);
  const alreadySaid = data.therapyNotes.filter((n) => n.addressed);
  const isEmpty = stillToSay.length === 0 && alreadySaid.length === 0 && fromCheckIns.length === 0;

  return (
    <main className="p-4 pb-24">
      <h1 className="text-xl font-semibold">Therapy</h1>

      <section className={`mt-4 ${panelClass}`}>
        <label htmlFor="therapy-note" className="block text-sm text-muted">
          Something to remember to say
        </label>
        <textarea
          id="therapy-note"
          rows={3}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="a sentence, no pressure to phrase it well"
          className={textareaClass}
        />
        <button type="button" onClick={keepNote} disabled={!draft.trim()} className={`mt-2 ${primaryButtonClass}`}>
          Keep for the session
        </button>
      </section>

      {fromCheckIns.length > 0 && (
        <section className="mt-4 flex flex-col gap-2">
          <h2 className="text-sm text-muted">From your check-ins</h2>
          {fromCheckIns.map(([key, day]) => (
            <div key={key} className={panelClass}>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-muted">{formatShortDay(key)}</span>
                <button
                  type="button"
                  onClick={() => unflagDay(key)}
                  className="text-xs text-muted underline decoration-border"
                >
                  said it
                </button>
              </div>
              <p className="mt-2 text-[15px] leading-relaxed text-text">{day.note}</p>
            </div>
          ))}
        </section>
      )}

      {stillToSay.length > 0 && (
        <section className="mt-4 flex flex-col gap-2">
          <h2 className="text-sm text-muted">Still to say</h2>
          {stillToSay.map((note) => (
            <div key={note.id} className={panelClass}>
              <p className="text-[15px] leading-relaxed text-text">{note.body}</p>
              <div className="mt-3 flex items-center justify-between gap-3">
                <span className="text-xs text-muted">{formatShortTimestamp(note.createdAt)}</span>
                <button
                  type="button"
                  onClick={() => toggleAddressed(note.id)}
                  className="rounded-lg border border-border bg-surface-2 px-3 py-1.5 text-xs text-accent active:scale-[0.98] touch-manipulation"
                >
                  said it
                </button>
              </div>
            </div>
          ))}
        </section>
      )}

      {alreadySaid.length > 0 && (
        <section className="mt-4 flex flex-col gap-2">
          <h2 className="text-sm text-muted">Said in past sessions</h2>
          {alreadySaid.map((note) => (
            <div key={note.id} className="rounded-2xl border border-border/60 bg-surface/40 p-4">
              <p className="text-[15px] leading-relaxed text-muted line-through decoration-border">{note.body}</p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-xs text-muted">{formatShortTimestamp(note.createdAt)}</span>
                <button
                  type="button"
                  onClick={() => toggleAddressed(note.id)}
                  className="text-xs text-muted underline decoration-border"
                >
                  un-say it
                </button>
              </div>
            </div>
          ))}
        </section>
      )}

      {isEmpty && (
        <p className="mt-6 text-sm leading-relaxed text-muted">
          Nothing to carry in yet. That's fine — if you check the box on a note in Today, it'll show up here.
        </p>
      )}
    </main>
  );
}
