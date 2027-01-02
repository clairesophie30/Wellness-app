import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { loadData, saveData } from "./storage.js";
import { keepDataSafe } from "./backup.js";
import { todayKey } from "./dates.js";

const AppDataContext = createContext(null);

const emptyDay = (date) => ({ date, completed: [] });

export function AppDataProvider({ children }) {
  const [data, setData] = useState(() => loadData());

  // Save on every change, but not on the very first render (nothing changed yet).
  const isFirstRender = useRef(true);
  const askedToKeep = useRef(false);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    saveData(data);
    if (!askedToKeep.current) {
      askedToKeep.current = true;
      keepDataSafe();
    }
  }, [data]);

  /** Change data with a mutating function applied to a shallow copy. */
  const update = useCallback((mutate) => {
    setData((current) => {
      const next = { ...current };
      mutate(next);
      return next;
    });
  }, []);

  /** Replace everything, e.g. after importing a backup. */
  const replaceAll = useCallback((next) => setData(next), []);

  const dayKey = todayKey();
  const today = data.days[dayKey] ?? emptyDay(dayKey);

  const patchToday = useCallback(
    (changes) => {
      update((draft) => {
        const day = draft.days[dayKey] ?? emptyDay(dayKey);
        draft.days = { ...draft.days, [dayKey]: { ...day, ...changes } };
      });
    },
    [update, dayKey],
  );

  const toggleCommitment = useCallback(
    (commitmentId) => {
      update((draft) => {
        const day = draft.days[dayKey] ?? emptyDay(dayKey);
        const done = day.completed.includes(commitmentId);
        draft.days = {
          ...draft.days,
          [dayKey]: {
            ...day,
            completed: done
              ? day.completed.filter((id) => id !== commitmentId)
              : [...day.completed, commitmentId],
          },
        };
      });
    },
    [update, dayKey],
  );

  const setScale = useCallback(
    (field, value) =>
      patchToday(field === "lightness" ? { lightness: value } : { energy: value }),
    [patchToday],
  );

  const markReachedOut = useCallback(
    () => patchToday({ reachedOut: true }),
    [patchToday],
  );

  const addCard = useCallback(
    (card) => {
      update((draft) => {
        const nextOrder =
          draft.cards.reduce((max, existing) => Math.max(max, existing.order), -1) + 1;
        draft.cards = [
          ...draft.cards,
          { ...card, id: `card-${Date.now().toString(36)}`, order: nextOrder, createdAt: new Date().toISOString() },
        ];
      });
    },
    [update],
  );

  const petGremlin = useCallback(() => {
    update((draft) => {
      draft.gremlin = { ...draft.gremlin, petCount: draft.gremlin.petCount + 1 };
    });
  }, [update]);

  const value = useMemo(
    () => ({
      data,
      update,
      replaceAll,
      today,
      patchToday,
      toggleCommitment,
      setScale,
      markReachedOut,
      addCard,
      petGremlin,
    }),
    [data, update, replaceAll, today, patchToday, toggleCommitment, setScale, markReachedOut, addCard, petGremlin],
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const context = useContext(AppDataContext);
  if (!context) throw new Error("useAppData must be used inside <AppDataProvider>");
  return context;
}
