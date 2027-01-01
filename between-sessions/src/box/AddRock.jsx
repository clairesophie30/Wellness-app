import { useState } from "react";
import { inputClass, panelClass, primaryButtonClass, secondaryButtonClass, textareaClass } from "../components/styles.js";

const SIZES = [
  { id: "small", label: "Small" },
  { id: "medium", label: "Medium" },
  { id: "large", label: "Heavy" },
];

/** Put an experience in the box by hand. */
export default function AddRock({ onAdd, onCancel }) {
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [size, setSize] = useState("medium");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (title.trim()) onAdd({ title: title.trim(), note: note.trim(), size });
      }}
      className={`mt-4 flex flex-col gap-3 ${panelClass}`}
    >
      <label className="text-sm text-muted">
        What is this pebble?
        <input value={title} onChange={(e) => setTitle(e.target.value)} className={inputClass} />
      </label>
      <label className="text-sm text-muted">
        Anything to keep with it (optional)
        <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} className={textareaClass} />
      </label>
      <div role="radiogroup" aria-label="How heavy is it?" className="flex gap-2">
        {SIZES.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={size === id}
            onClick={() => setSize(id)}
            className={`flex-1 rounded-xl border px-3 py-2.5 text-sm ${size === id ? "border-accent bg-accent-soft text-text" : "border-border bg-surface-2 text-muted"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="flex gap-3">
        <button type="submit" disabled={!title.trim()} className={primaryButtonClass}>
          Put it in the box
        </button>
        <button type="button" onClick={onCancel} className={`w-full ${secondaryButtonClass}`}>
          Cancel
        </button>
      </div>
    </form>
  );
}
