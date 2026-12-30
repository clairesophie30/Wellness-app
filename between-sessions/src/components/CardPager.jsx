/** Previous / next controls for stepping through cards one at a time. */
export default function CardPager({ index, count, onChange }) {
  if (count <= 1) return null;
  const buttonClass =
    "rounded-xl border border-border bg-surface-2 px-5 py-3 text-sm text-text disabled:opacity-40 active:scale-[0.98] touch-manipulation";

  return (
    <nav className="flex items-center justify-center gap-4 pb-2">
      <button
        type="button"
        onClick={() => onChange(Math.max(0, index - 1))}
        disabled={index === 0}
        aria-label="Previous"
        className={buttonClass}
      >
        ←
      </button>
      <span className="text-xs tabular-nums text-muted">
        {index + 1} / {count}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(count - 1, index + 1))}
        disabled={index === count - 1}
        aria-label="Next"
        className={buttonClass}
      >
        →
      </button>
    </nav>
  );
}
