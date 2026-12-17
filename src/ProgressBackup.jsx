import { useRef, useState } from "react";
import "./ProgressBackup.css";

function drillCount(count, qualifier = "") {
  return `${count} ${qualifier}${count === 1 ? "drill" : "drills"}`;
}

export default function ProgressBackup({ store, onRestored, busy }) {
  const dialog = useRef(null);
  const fileInput = useRef(null);
  const [importing, setImporting] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  function exportFile() {
    setError("");
    setStatus("");
    try {
      const file = new Blob([store.exportBackup()], { type: "application/json" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(file);
      link.download = `rulepath-progress-${new Date().toISOString().slice(0, 10)}.json`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
      setStatus("Download started. Keep the JSON file in a safe place.");
    } catch (reason) {
      setError(reason.message || "The backup could not be downloaded.");
    }
  }

  async function importFile(event) {
    const file = event.target.files[0];
    if (!file) return;
    event.target.value = "";
    setImporting(true);
    setError("");
    setStatus("Checking your backup…");
    try {
      const { restored, skipped, remaining } = await store.importBackup(await file.text());
      const result = `Restored ${drillCount(restored)}. Kept ${drillCount(skipped, "existing ")}.`;
      if (remaining) {
        setStatus("");
        setError(`${result} Could not save ${drillCount(remaining)}. Check browser storage and retry.`);
      } else {
        setStatus(result);
      }
      if (restored) onRestored();
    } catch (reason) {
      setStatus("");
      setError(reason.message || "The backup could not be read.");
    } finally {
      setImporting(false);
    }
  }

  return (
    <>
      <button type="button" className="progress-backup-trigger" aria-haspopup="dialog"
        onClick={() => dialog.current.showModal()}>
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
        </svg>
        Progress backup
      </button>
      <dialog ref={dialog} className="progress-backup" aria-labelledby="backup-title"
        aria-describedby="backup-description" onClose={() => {
          if (!importing) { setStatus(""); setError(""); }
        }}>
        <div className="backup-heading">
          <h2 id="backup-title">Progress backup</h2>
          <button type="button" className="backup-close" onClick={() => dialog.current.close()}>Close</button>
        </div>
        <p id="backup-description">
          Progress stays in this browser. Export a JSON file to keep your scores and unfinished runs
          for all courses, including archived ones.
        </p>
        <p>Import adds only missing drills. Existing progress stays unchanged.</p>
        <div className="backup-actions">
          <button type="button" disabled={busy || importing} onClick={exportFile}>Export progress</button>
          <button type="button" className="backup-import" disabled={busy || importing}
            onClick={() => fileInput.current.click()}>Import progress</button>
          <input ref={fileInput} hidden type="file" aria-label="Progress backup file"
            accept=".json,application/json" onChange={importFile} />
        </div>
        <p role="status">{busy ? "Saving your latest answers…" : status}</p>
        {error && <p role="alert">{error}</p>}
      </dialog>
    </>
  );
}
