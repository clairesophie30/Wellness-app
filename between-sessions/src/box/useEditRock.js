import { useCallback } from "react";
import { useAppData } from "../data/AppDataProvider.jsx";

/** Changes the words on a pebble, wherever they're really stored. */
export function useEditRock() {
  const { update } = useAppData();
  return useCallback(
    (rock, changes) =>
      update((d) => {
        if (rock.kind === "experience" || rock.kind === "moment") {
          d.rocks = d.rocks.map((r) => (r.id === rock.id ? { ...r, ...changes } : r));
          return;
        }
        const { title, note } = changes;
        if (rock.kind === "evidence") {
          d.cards = d.cards.map((c) => (c.id === rock.id ? { ...c, title, body: note } : c));
          return;
        }
        const day = d.days[rock.dayKey];
        const feelings = day.feelings.map((f) => (f.id === rock.id ? { ...f, name: title, note } : f));
        d.days = { ...d.days, [rock.dayKey]: { ...day, feelings } };
      }),
    [update],
  );
}
