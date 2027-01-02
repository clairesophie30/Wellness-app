import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { useAppData } from "../../data/AppDataProvider.jsx";
import { collectRocks } from "../../data/rocks.js";
import QuietCompany from "../../box/QuietCompany.jsx";
import BackLink from "../../components/BackLink.jsx";
import { primaryButtonClass, textareaClass } from "../../components/styles.js";

const WEIGHTS = [
  { id: "small", label: "Small" },
  { id: "medium", label: "Medium" },
  { id: "large", label: "Heavy" },
];
const NO_WORDS = "Something I sat with";
const TOO_MUCH = "/now/check?start=skills";

/**
 * A place to be with a thought or feeling without answering it or making it
 * smaller. It becomes a pebble as soon as the sitting starts, so leaving at any
 * point is fine. `?pebble=<id>` sits with one that's already in the box.
 */
export default function SitWithIt() {
  const { data, update } = useAppData();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const existing = collectRocks(data).find((rock) => rock.id === params.get("pebble"));

  const [pebble, setPebble] = useState(existing ? { id: existing.id, size: existing.size } : null);
  const [finished, setFinished] = useState(false);
  const [words, setWords] = useState("");

  const begin = (size) => {
    const id = `rock-${Date.now().toString(36)}`;
    const text = words.trim();
    update((d) => {
      d.rocks = [...d.rocks, { id, title: text || NO_WORDS, note: "", size, createdAt: new Date().toISOString() }];
    });
    setPebble({ id, size });
  };

  if (!pebble) {
    return (
      <main className="flex min-h-dvh flex-col p-4 pb-24">
        <BackLink className="self-start" />
        <h1 className="mt-10 text-2xl font-semibold">This is here right now.</h1>
        <label className="mt-6 text-sm text-muted">
          A few words for it, if you want
          <textarea rows={3} value={words} onChange={(e) => setWords(e.target.value)} className={textareaClass} />
        </label>
        <p id="weight-label" className="mt-8 text-[15px] text-text">
          How heavy is it?
        </p>
        <div role="group" aria-labelledby="weight-label" className="mt-3 flex gap-3">
          {WEIGHTS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => begin(id)}
              className="flex-1 rounded-2xl border border-border bg-surface py-5 text-text active:scale-[0.98] touch-manipulation"
            >
              {label}
            </button>
          ))}
        </div>
        <Link to={TOO_MUCH} className="mt-10 self-center py-2 text-sm text-muted underline decoration-border">
          this is too much right now
        </Link>
      </main>
    );
  }

  if (finished) {
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center p-6 pb-24 text-center">
        <h1 className="text-2xl font-semibold">It can stay here.</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">I can carry it and still have my day.</p>
        <Link to="/" className={`mt-8 block max-w-xs ${primaryButtonClass}`}>
          Back to the day
        </Link>
        <Link to="/gremlin" className="mt-4 py-2 text-sm text-muted underline decoration-border">
          see the box
        </Link>
      </main>
    );
  }

  const { hue } = data.gremlin.appearance;
  return (
    <main className="quiet-screen fixed inset-0 z-[60] flex flex-col items-center">
      <div className="min-h-0 w-full max-w-md flex-1">
        <QuietCompany rockId={pebble.id} size={pebble.size} hue={hue} />
      </div>
      <button type="button" onClick={() => setFinished(true)} className="px-8 py-3 text-[15px] touch-manipulation">
        I’m ready
      </button>
      <button type="button" onClick={() => navigate(TOO_MUCH)} className="mb-5 px-8 py-3 text-sm touch-manipulation">
        this is too much right now
      </button>
    </main>
  );
}
