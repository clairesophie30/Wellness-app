import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import MomentForm from "./MomentForm.jsx";
import { inputClass, panelClass, primaryButtonClass, secondaryButtonClass, textareaClass } from "../components/styles.js";

const quietLink = "text-sm text-muted underline decoration-border";

/** What a pebble holds. The words can be edited, but the pebble always stays. */
export default function RockDetails({ rock, onSave, onClose, closeLabel = "put it back" }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(rock.title);
  const [note, setNote] = useState(rock.note ?? "");
  const ref = useRef(null);
  // Braces matter: newer browsers return a promise here, which React would treat as cleanup.
  useEffect(() => {
    ref.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, []);

  if (editing && rock.kind === "moment") {
    return (
      <MomentForm
        moment={rock.moment}
        onSave={(changes) => {
          onSave(rock, changes);
          setEditing(false);
        }}
        onCancel={() => setEditing(false)}
      />
    );
  }

  if (editing) {
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!title.trim()) return;
          onSave(rock, { title: title.trim(), note: note.trim() });
          setEditing(false);
        }}
        className={`mt-4 flex flex-col gap-3 ${panelClass}`}
      >
        <label className="text-sm text-muted">
          Name
          <input value={title} onChange={(e) => setTitle(e.target.value)} className={inputClass} />
        </label>
        <label className="text-sm text-muted">
          What it holds
          <textarea rows={4} value={note} onChange={(e) => setNote(e.target.value)} className={textareaClass} />
        </label>
        <div className="flex gap-3">
          <button type="submit" disabled={!title.trim()} className={primaryButtonClass}>
            Save
          </button>
          <button type="button" onClick={() => setEditing(false)} className={`w-full ${secondaryButtonClass}`}>
            Cancel
          </button>
        </div>
      </form>
    );
  }

  return (
    <section ref={ref} className={`mt-4 scroll-mb-36 ${panelClass}`}>
      <p className="text-xs text-muted">{[rock.kindLabel, rock.dateLabel].filter(Boolean).join(" · ")}</p>
      <h2 className="mt-1 break-words text-lg font-semibold">{rock.title}</h2>
      {rock.note && <p className="mt-2 whitespace-pre-line break-words text-[15px] leading-relaxed text-text">{rock.note}</p>}
      {rock.details?.length > 0 && (
        <dl className="mt-3 flex flex-col gap-2">
          {rock.details.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-xs text-muted">{label}</dt>
              <dd className="break-words text-[15px] leading-relaxed text-text">{value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
        <Link to={`/now/sit?pebble=${encodeURIComponent(rock.id)}`} className={quietLink}>
          sit with it
        </Link>
        <button type="button" onClick={onClose} className={quietLink}>
          {closeLabel}
        </button>
        {rock.kind !== "reach" && (
          <button type="button" onClick={() => setEditing(true)} className={quietLink}>
            change the words
          </button>
        )}
      </div>
    </section>
  );
}
