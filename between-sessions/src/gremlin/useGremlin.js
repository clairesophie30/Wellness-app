import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useAppData } from "../data/AppDataProvider.jsx";
import {
  linesForWarmth,
  nextAttention,
  nextBehaviourDelay,
  nextBlinkDelay,
  pickBehaviour,
  pickLine,
  warmthSince,
} from "./behaviour.js";

const HOLD_DELAY_MS = 600; // press this long to "hold" (settle) the gremlin
const RAPID_PET_MS = 900; // two pets closer than this count as rapid
const IDLE_LINE_MS = 45_000; // say something after this long without interaction
const ATTENTION_TICK_MS = 15_000;
const SQUASH_MS = 380;
const RECENT_LINES = 6;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;

// Shared across every gremlin on screen during one app session, so the
// greeting only happens once per visit.
let hasGreetedThisSession = false;
let lastSceneContext = null;

/**
 * Everything the gremlin needs to feel alive. `sceneContext` is the kind of
 * line to say on this screen (e.g. "in-now"); it defaults to "idle".
 */
export function useGremlin(sceneContext) {
  const { data, update, petGremlin } = useAppData();
  const lines = data.gremlinLines;

  const [attention, setAttention] = useState("calm");
  const [blinking, setBlinking] = useState(false);
  const [behaviour, setBehaviour] = useState(null);
  const [squashing, setSquashing] = useState(false);
  const [held, setHeld] = useState(false);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });
  const [line, setLine] = useState(null);

  const containerRef = useRef(null);
  const recentLineIds = useRef([]);
  const lastInteraction = useRef(Date.now());
  const holdTimer = useRef(null);
  const lastPetAt = useRef(0);

  const warmth = useMemo(() => warmthSince(data.gremlin.lastSeen), [data.gremlin.lastSeen]);

  const say = useCallback(
    (context) => {
      const allowed = linesForWarmth(lines, warmth);
      const chosen = pickLine(allowed, context, recentLineIds.current);
      if (chosen) {
        recentLineIds.current = [chosen.id, ...recentLineIds.current].slice(0, RECENT_LINES);
        setLine(chosen);
      }
    },
    [lines, warmth],
  );

  // Keep a ref to the latest `say` so timers always use the current one.
  const sayRef = useRef(say);
  useEffect(() => {
    sayRef.current = say;
  }, [say]);

  const latest = useRef({ warmth, update, sceneContext });
  latest.current = { warmth, update, sceneContext };

  // Greeting on the first gremlin of the visit; otherwise a scene-specific line.
  useEffect(() => {
    const { warmth: w, update: save, sceneContext: scene } = latest.current;
    if (!hasGreetedThisSession) {
      hasGreetedThisSession = true;
      lastSceneContext = scene ?? null;
      sayRef.current(w > 0 ? "welcome-back" : "greeting");
      setAttention((a) => nextAttention(a, "visit"));
      save((draft) => {
        draft.gremlin = { ...draft.gremlin, lastSeen: new Date().toISOString() };
      });
      return;
    }
    if (scene && scene !== lastSceneContext) {
      lastSceneContext = scene;
      sayRef.current(scene);
    }
  }, []);

  // Blinking.
  useEffect(() => {
    let blinkTimer;
    let openTimer;
    const schedule = () => {
      blinkTimer = window.setTimeout(() => {
        setBlinking(true);
        openTimer = window.setTimeout(() => setBlinking(false), 130);
        schedule();
      }, nextBlinkDelay());
    };
    schedule();
    return () => {
      window.clearTimeout(blinkTimer);
      window.clearTimeout(openTimer);
    };
  }, []);

  // Idle behaviours (skipped with reduced motion, while asleep or held).
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let startTimer;
    let endTimer;
    const schedule = () => {
      startTimer = window.setTimeout(() => {
        if (attention !== "asleep" && !held) {
          const chosen = pickBehaviour();
          if (chosen) {
            setBehaviour(chosen.id);
            endTimer = window.setTimeout(() => setBehaviour(null), chosen.durationMs);
          }
        }
        schedule();
      }, nextBehaviourDelay(attention));
    };
    schedule();
    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(endTimer);
    };
  }, [attention, held]);

  // Attention drifts over time.
  useEffect(() => {
    const id = window.setInterval(() => {
      setAttention((a) => nextAttention(a, "tick"));
    }, ATTENTION_TICK_MS);
    return () => window.clearInterval(id);
  }, []);

  // Say something now and then if left alone.
  useEffect(() => {
    const id = window.setInterval(() => {
      if (Date.now() - lastInteraction.current < IDLE_LINE_MS) return;
      lastInteraction.current = Date.now();
      sayRef.current(sceneContext ?? "idle");
    }, 5000);
    return () => window.clearInterval(id);
  }, [sceneContext]);

  // Eyes follow the pointer.
  useEffect(() => {
    const onMove = (event) => {
      const el = containerRef.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      const centerX = box.left + box.width / 2;
      const centerY = box.top + box.height / 2;
      const x = Math.max(-1, Math.min(1, (event.clientX - centerX) / (box.width * 1.4)));
      const y = Math.max(-1, Math.min(1, (event.clientY - centerY) / (box.height * 1.4)));
      setGaze({ x, y });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const onPointerDown = useCallback(() => {
    lastInteraction.current = Date.now();
    setSquashing(true);
    window.setTimeout(() => setSquashing(false), SQUASH_MS);

    const now = Date.now();
    const rapid = now - lastPetAt.current < RAPID_PET_MS;
    lastPetAt.current = now;

    setAttention((a) => nextAttention(a, rapid ? "rapidPet" : "pet"));
    petGremlin();
    sayRef.current("pet");

    // Keep pressing to hold: the gremlin settles and goes quiet.
    holdTimer.current = window.setTimeout(() => {
      setHeld(true);
      setAttention((a) => nextAttention(a, "hold"));
      setLine(null);
    }, HOLD_DELAY_MS);
  }, [petGremlin]);

  const onPointerUp = useCallback(() => {
    if (holdTimer.current) window.clearTimeout(holdTimer.current);
    holdTimer.current = null;
    setHeld(false);
  }, []);

  return {
    attention,
    blinking,
    behaviour,
    squashing,
    held,
    gaze,
    line,
    say,
    onPointerDown,
    onPointerUp,
    containerRef,
  };
}
