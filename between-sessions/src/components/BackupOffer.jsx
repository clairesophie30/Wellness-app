import { useAppData } from "../data/AppDataProvider.jsx";
import { backupDone, backupNotNow, downloadBackup, shouldOfferBackup } from "../data/backup.js";
import { panelClass, secondaryButtonClass } from "./styles.js";

/** A quiet card on Today, now and then, offering to save a copy. */
export default function BackupOffer() {
  const { data, update } = useAppData();
  if (!shouldOfferBackup(data)) return null;

  const save = () => {
    downloadBackup(data);
    update((d) => {
      d.backup = backupDone();
    });
  };
  const notNow = () =>
    update((d) => {
      d.backup = backupNotNow(d.backup);
    });

  return (
    <section className={`mt-4 ${panelClass}`}>
      <p className="text-[15px] leading-relaxed text-text">Your words only live on this device. Want to save a copy somewhere safe?</p>
      <div className="mt-3 flex items-center gap-5">
        <button type="button" onClick={save} className={secondaryButtonClass}>
          Save a copy
        </button>
        <button type="button" onClick={notNow} className="py-2 text-sm text-muted underline decoration-border">
          not now
        </button>
      </div>
    </section>
  );
}
