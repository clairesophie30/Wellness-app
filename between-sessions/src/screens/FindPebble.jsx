import { useState } from "react";
import { useAppData } from "../data/AppDataProvider.jsx";
import { collectRocks } from "../data/rocks.js";
import { searchRocks } from "../data/searchRocks.js";
import { pebbleLook } from "../box/pebbles.js";
import RockDetails from "../box/RockDetails.jsx";
import { useEditRock } from "../box/useEditRock.js";
import BackLink from "../components/BackLink.jsx";
import { inputClass } from "../components/styles.js";

const SHOW = [
  { id: "all", label: "Everything" },
  { id: "moments", label: "Just moments" },
];

/** Every pebble as a list of words, for finding one without hunting in the box. */
export default function FindPebble() {
  const { data } = useAppData();
  const editRock = useEditRock();
  const [query, setQuery] = useState("");
  const [show, setShow] = useState("all");
  const [openId, setOpenId] = useState(null);

  const all = collectRocks(data);
  const found = searchRocks(all, query, { momentsOnly: show === "moments", animals: data.animals });

  return (
    <main className="p-4 pb-24">
      <BackLink to="/gremlin" />
      <h1 className="mt-3 text-xl font-semibold">Find a pebble</h1>
      <input
        type="search"
        aria-label="Search your pebbles"
        placeholder="a name, a place, any word"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className={`${inputClass} mt-3 placeholder:text-muted`}
      />
      <div role="radiogroup" aria-label="Which pebbles to show" className="mt-3 flex gap-2">
        {SHOW.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={show === id}
            onClick={() => setShow(id)}
            className={`flex-1 rounded-xl border px-3 py-2.5 text-sm touch-manipulation ${show === id ? "border-accent bg-accent-soft text-text" : "border-border bg-surface-2 text-muted"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <ul className="mt-3 divide-y divide-border">
        {found.map((rock) => (
          <li key={rock.id}>
            {openId === rock.id ? (
              <div className="pb-4">
                <RockDetails rock={rock} onSave={editRock} onClose={() => setOpenId(null)} closeLabel="close" />
              </div>
            ) : (
              <button type="button" onClick={() => setOpenId(rock.id)} className="flex w-full items-center gap-3 py-3 text-left touch-manipulation">
                <span aria-hidden="true" className="h-4 w-6 shrink-0 rounded-[50%]" style={{ background: pebbleLook(rock.id).color }} />
                <span className="min-w-0">
                  <span className="block break-words text-[15px] text-text">{rock.title}</span>
                  <span className="block text-xs text-muted">{[rock.kindLabel, rock.dateLabel].filter(Boolean).join(" · ")}</span>
                </span>
              </button>
            )}
          </li>
        ))}
      </ul>
      {found.length === 0 && (
        <p className="mt-4 text-[15px] leading-relaxed text-muted">
          {query.trim() ? "No pebbles with that word. Try another one." : show === "moments" ? "No moments yet. You can keep one whenever you like." : "No pebbles yet."}
        </p>
      )}
    </main>
  );
}
