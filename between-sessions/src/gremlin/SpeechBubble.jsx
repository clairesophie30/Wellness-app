/** What the gremlin is saying. Keeps its height so the page doesn't jump. */
export default function SpeechBubble({ line }) {
  return (
    <div className="min-h-20 px-2" aria-live="polite">
      {line && (
        <p
          key={line.id}
          className="animate-[speech_320ms_ease-out] rounded-2xl border border-border bg-surface px-4 py-3 text-center text-[15px] leading-snug text-text"
        >
          {line.text}
        </p>
      )}
    </div>
  );
}
