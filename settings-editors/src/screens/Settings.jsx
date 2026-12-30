import { useRef, useState } from "react";
import { useAppData } from "../data/AppDataProvider.jsx";
import { exportData, importData } from "../data/storage.js";
import { useGremlin } from "../gremlin/useGremlin.js";
import Gremlin from "../gremlin/Gremlin.jsx";
import SettingsLists from "./SettingsLists.jsx";
import { inputClass, panelClass, secondaryButtonClass } from "../components/styles.js";

export default function Settings() {
  const { data, update, replaceAll } = useAppData();
  const gremlinLife = useGremlin();
  const { gremlin } = data;
  const [name, setName] = useState(gremlin.name);
  const [importError, setImportError] = useState(null);
  const fileInput = useRef(null);

  const saveName = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    update((d) => {
      d.gremlin = { ...d.gremlin, name: trimmed };
    });
  };

  const setHue = (hue) => {
    update((d) => {
      d.gremlin = { ...d.gremlin, appearance: { ...d.gremlin.appearance, hue } };
    });
  };

  const downloadBackup = () => {
    const blob = new Blob([exportData(data)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `between-sessions-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const restoreBackup = (event) => {
    const file = event.target.files?.[0];
    event.target.value = ""; // allow choosing the same file again
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        replaceAll(importData(String(reader.result)));
        setImportError(null);
      } catch {
        setImportError("That file couldn't be read. Nothing was changed.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <main className="p-4 pb-24">
      <h1 className="text-xl font-semibold">Settings</h1>

      <section className={`mt-4 ${panelClass}`}>
        <div className="mx-auto w-full max-w-[140px]">
          <Gremlin life={gremlinLife} hue={gremlin.appearance.hue} scale={gremlin.appearance.scale} name={gremlin.name} />
        </div>
        <label htmlFor="gremlin-name" className="mt-3 block text-sm text-muted">
          Name
        </label>
        <input
          id="gremlin-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={saveName}
          className={inputClass}
        />
        <label htmlFor="gremlin-hue" className="mt-4 block text-sm text-muted">
          Colour
        </label>
        <input
          id="gremlin-hue"
          type="range"
          min={0}
          max={360}
          value={gremlin.appearance.hue}
          onChange={(e) => setHue(Number(e.target.value))}
          className="mt-1 w-full accent-[var(--accent)]"
        />
      </section>

      <SettingsLists />

      <section className={`mt-4 ${panelClass}`}>
        <h2 className="text-sm text-muted">Backup</h2>
        <p className="mt-1 text-[13px] leading-relaxed text-muted">
          Everything lives only on this device. Export a copy somewhere safe, or restore from one.
        </p>
        <div className="mt-3 flex gap-3">
          <button type="button" onClick={downloadBackup} className={`flex-1 ${secondaryButtonClass}`}>
            Export
          </button>
          <button type="button" onClick={() => fileInput.current?.click()} className={`flex-1 ${secondaryButtonClass}`}>
            Import
          </button>
        </div>
        <input ref={fileInput} type="file" accept="application/json" onChange={restoreBackup} className="hidden" />
        {importError && <p className="mt-2 text-[13px] text-warm">{importError}</p>}
      </section>
    </main>
  );
}
