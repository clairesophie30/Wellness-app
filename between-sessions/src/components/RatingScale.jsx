const VALUES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

/** A row of 1–10 buttons, e.g. "How light does today feel?" */
export default function RatingScale({ label, lowLabel, highLabel, value, onChange }) {
  return (
    <fieldset className="w-full">
      <legend className="mb-2 text-sm text-muted">{label}</legend>
      <div className="flex gap-1" role="radiogroup" aria-label={label}>
        {VALUES.map((n) => {
          const selected = value === n;
          const below = value != null && n < value;
          return (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={`${label}: ${n} of 10`}
              onClick={() => onChange(n)}
              className={[
                "h-12 flex-1 rounded-lg border text-xs tabular-nums transition-colors",
                "active:scale-95 touch-manipulation",
                selected
                  ? "border-accent bg-accent text-bg font-semibold"
                  : below
                    ? "border-border bg-accent-soft text-muted"
                    : "border-border bg-surface-2 text-muted",
              ].join(" ")}
            >
              {n}
            </button>
          );
        })}
      </div>
      <div className="mt-1.5 flex justify-between text-xs text-muted">
        <span>{lowLabel}</span>
        <span>{highLabel}</span>
      </div>
    </fieldset>
  );
}
