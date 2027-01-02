import { exportData } from "./storage.js";
import { toDayKey } from "./dates.js";

const DAY_MS = 86_400_000;
const FIRST_OFFER_DAYS = 7;
const NEXT_OFFER_DAYS = 30;
const NOT_NOW_DAYS = 14;

/** Saves a copy of everything as a file. */
export function downloadBackup(data) {
  const url = URL.createObjectURL(new Blob([exportData(data)], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `between-sessions-${toDayKey(new Date())}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

/** Asks the browser not to clear the app's data when space runs low. */
export async function keepDataSafe() {
  try {
    if (await navigator.storage?.persisted?.()) return;
    await navigator.storage?.persist?.();
  } catch {
    // Not supported here. Backups still work.
  }
}

/** Is it time to offer a backup? Only when there's something worth keeping. */
export function shouldOfferBackup(data, now = new Date()) {
  const { savedAt, notBefore } = data.backup;
  if (notBefore && now < new Date(notBefore)) return false;
  if (Object.keys(data.days).length + data.rocks.length + data.therapyNotes.length < 3) return false;
  const days = (now - new Date(savedAt ?? data.gremlin.createdAt)) / DAY_MS;
  return days >= (savedAt ? NEXT_OFFER_DAYS : FIRST_OFFER_DAYS);
}

export const backupDone = (now = new Date()) => ({ savedAt: now.toISOString(), notBefore: null });

export const backupNotNow = (backup, now = new Date()) => ({
  ...backup,
  notBefore: new Date(now.getTime() + NOT_NOW_DAYS * DAY_MS).toISOString(),
});
