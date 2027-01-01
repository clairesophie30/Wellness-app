import { useState } from "react";
import { inputClass, panelClass, primaryButtonClass, secondaryButtonClass, textareaClass } from "./styles.js";

/**
 * A Settings section for adding, editing and removing items in a list.
 *
 * `fields` describes the form: { key, label, placeholder, type, multiline, required }.
 * A field with `options` ([{ value, label }]) is a dropdown.
 * `onSave(values, id)` gets a null id for a new item. `onRemove(id)` is called
 * only after the person confirms.
 */
export default function ListEditor({ title, hint, addLabel, items, fields, onSave, onRemove }) {
  const [editingId, setEditingId] = useState(null); // an item's id, "new", or null
  const [values, setValues] = useState({});
  const [confirming, setConfirming] = useState(false);

  const titleField = fields[0].key;

  const open = (item) => {
    setEditingId(item ? item.id : "new");
    setValues(Object.fromEntries(fields.map(({ key, options }) => [key, item?.[key] ?? options?.[0].value ?? ""])));
    setConfirming(false);
  };

  const close = () => {
    setEditingId(null);
    setConfirming(false);
  };

  const canSave = fields.every(({ key, required }) => !required || values[key]?.trim());

  const save = (event) => {
    event.preventDefault();
    if (!canSave) return;
    const trimmed = Object.fromEntries(fields.map(({ key }) => [key, values[key].trim()]));
    onSave(trimmed, editingId === "new" ? null : editingId);
    close();
  };

  const form = editingId && (
    <form onSubmit={save} className="flex flex-col gap-3 py-3">
      {fields.map(({ key, label, placeholder, type = "text", multiline, options }) => {
        const Field = options ? "select" : multiline ? "textarea" : "input";
        return (
          <label key={key} className="block text-sm text-muted">
            {label}
            <Field
              {...(options ? {} : multiline ? { rows: 4 } : { type })}
              value={values[key]}
              placeholder={placeholder}
              onChange={(e) => setValues((v) => ({ ...v, [key]: e.target.value }))}
              className={multiline ? textareaClass : `${inputClass} placeholder:text-muted`}
            >
              {options?.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Field>
          </label>
        );
      })}
      <div className="flex gap-3">
        <button type="submit" disabled={!canSave} className={primaryButtonClass}>
          Save
        </button>
        <button type="button" onClick={close} className={`w-full ${secondaryButtonClass}`}>
          Cancel
        </button>
      </div>
      {editingId !== "new" &&
        (confirming ? (
          <div className="flex items-center justify-center gap-5 py-2 text-sm">
            <span className="text-text">Remove this?</span>
            <button
              type="button"
              onClick={() => {
                onRemove(editingId);
                close();
              }}
              className="text-warm underline"
            >
              Yes, remove
            </button>
            <button type="button" onClick={() => setConfirming(false)} className="text-muted underline">
              Keep it
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setConfirming(true)} className="py-2 text-sm text-muted underline">
            Remove
          </button>
        ))}
    </form>
  );

  return (
    <section className={`mt-4 ${panelClass}`}>
      <h2 className="font-semibold text-text">{title}</h2>
      <p className="mt-1 text-[13px] leading-relaxed text-muted">{hint}</p>

      <ul className="mt-2 divide-y divide-border">
        {items.map((item) => (
          <li key={item.id}>
            {editingId === item.id ? (
              form
            ) : (
              <button
                type="button"
                onClick={() => open(item)}
                aria-label={`Edit ${item[titleField]}`}
                className="flex w-full items-center justify-between gap-3 py-3 text-left touch-manipulation"
              >
                <span className="min-w-0 break-words text-[15px] text-text">{item[titleField]}</span>
                <span className="shrink-0 text-sm text-accent">Edit</span>
              </button>
            )}
          </li>
        ))}
      </ul>

      {editingId === "new" ? (
        form
      ) : (
        <button type="button" onClick={() => open(null)} className={`mt-2 w-full ${secondaryButtonClass}`}>
          {addLabel}
        </button>
      )}
    </section>
  );
}
