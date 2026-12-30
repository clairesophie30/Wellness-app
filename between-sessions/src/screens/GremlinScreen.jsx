import { useState } from "react";
import { useAppData } from "../data/AppDataProvider.jsx";
import { useGremlin } from "../gremlin/useGremlin.js";
import Gremlin from "../gremlin/Gremlin.jsx";
import SpeechBubble from "../gremlin/SpeechBubble.jsx";
import { primaryButtonClass } from "../components/styles.js";

/** Shown the first time, before the gremlin has a name. */
function NameGremlin({ onName }) {
  const [name, setName] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const trimmed = name.trim();
        if (trimmed) onName(trimmed);
      }}
      className="mx-auto mt-6 max-w-sm px-4 text-center"
    >
      <p className="text-[15px] leading-relaxed text-muted">Something has moved in. It refuses to explain itself.</p>
      <p className="mt-3 text-[15px] leading-relaxed text-text">What are you going to call it?</p>
      <input
        autoFocus
        value={name}
        onChange={(e) => setName(e.target.value)}
        maxLength={24}
        placeholder="a name"
        aria-label="Name your gremlin"
        className="mt-4 w-full rounded-xl border border-border bg-surface-2 px-4 py-3 text-center text-lg text-text placeholder:text-muted focus:border-accent focus:outline-none"
      />
      <button type="submit" disabled={!name.trim()} className={`mt-3 ${primaryButtonClass}`}>
        That's the one
      </button>
      <p className="mt-3 text-xs text-muted">You can change it later in Settings.</p>
    </form>
  );
}

export default function GremlinScreen() {
  const { data, update } = useAppData();
  const life = useGremlin("idle");
  const { gremlin } = data;

  if (!gremlin.name) {
    return (
      <main className="p-4">
        <div className="mx-auto max-w-[260px]">
          <Gremlin life={life} hue={gremlin.appearance.hue} scale={gremlin.appearance.scale} name="" />
        </div>
        <NameGremlin
          onName={(name) =>
            update((d) => {
              d.gremlin = { ...d.gremlin, name };
            })
          }
        />
      </main>
    );
  }

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center p-4">
      <div className="w-full max-w-[280px]">
        <Gremlin life={life} hue={gremlin.appearance.hue} scale={gremlin.appearance.scale} name={gremlin.name} />
      </div>
      <div className="mt-2 w-full max-w-sm">
        <SpeechBubble line={life.line} />
      </div>
      <p className="mt-1 text-xs text-muted">{life.held ? "held" : "tap to pet · press and hold to settle"}</p>
    </main>
  );
}
