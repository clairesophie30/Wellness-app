import { useEffect, useState } from "react";
import { todayKey } from "../data/dates.js";

const KEY = "between-sessions/last-woke";

const shouldSkip = () => {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return true;
  try {
    return localStorage.getItem(KEY) === todayKey();
  } catch {
    return false;
  }
};

/**
 * The gremlin waking up when the lid opens, the first time each day:
 *   under      a lump beneath the blanket, grumbling
 *   squinting  its head is out and it's looking at the light
 *   awake      settled in
 */
export function useWaking() {
  const [stage, setStage] = useState(() => (shouldSkip() ? "awake" : "under"));

  useEffect(() => {
    if (stage === "awake") return;
    const timers = [
      window.setTimeout(() => setStage("squinting"), 1100),
      window.setTimeout(() => {
        setStage("awake");
        try {
          localStorage.setItem(KEY, todayKey());
        } catch {
          // Storage unavailable: it will just wake up again next time.
        }
      }, 3400),
    ];
    return () => timers.forEach((id) => window.clearTimeout(id));
    // Runs once: the timers cover the whole sequence.
  }, []);

  return stage;
}
