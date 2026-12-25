import { useState } from "react";
import Button from "../ui/Button.jsx";
import Alert from "../ui/Alert.jsx";
import { removeEventGuide, uploadEventGuide } from "../../api/events.js";

const MAX_SIZE = 5 * 1024 * 1024;

export default function GuideUploader({ event, onChange }) {
  const [file, setFile] = useState(null);
  const [inputKey, setInputKey] = useState(0);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function handleChoose(e) {
    const chosen = e.target.files[0];
    setError("");
    if (!chosen) {
      setFile(null);
      return;
    }
    if (chosen.type !== "application/pdf") {
      setFile(null);
      setError("Choose a PDF file");
      return;
    }
    if (chosen.size > MAX_SIZE) {
      setFile(null);
      setError("The PDF must be smaller than 5 MB");
      return;
    }
    setFile(chosen);
  }

  async function handleUpload() {
    setBusy(true);
    setError("");
    try {
      const form = new FormData();
      form.append("file", file);
      const data = await uploadEventGuide(event.id, form);
      onChange(data.event);
      setFile(null);
      setInputKey((k) => k + 1);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleRemove() {
    setBusy(true);
    setError("");
    try {
      const data = await removeEventGuide(event.id);
      onChange(data.event);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <p className="font-display text-[11px] font-bold uppercase tracking-[0.8px] text-[#46464b]">
        Race Guide PDF: {event.has_guide ? "Uploaded" : "None yet"}
      </p>
      <Alert>{error}</Alert>
      <input
        key={inputKey}
        type="file"
        accept="application/pdf"
        onChange={handleChoose}
        aria-label={`Race guide PDF for ${event.event_name}`}
        className="w-full text-xs text-[#46464b] file:mr-3 file:cursor-pointer file:rounded-[4px] file:border-0 file:bg-[#17181c] file:px-3 file:py-1.5 file:text-[11px] file:font-bold file:uppercase file:text-white hover:file:bg-black"
      />
      <div className="flex flex-wrap gap-2">
        <Button onClick={handleUpload} disabled={!file || busy}>
          {busy ? "Working..." : "Upload PDF"}
        </Button>
        {event.has_guide && (
          <Button variant="outline" onClick={handleRemove} disabled={busy}>
            Remove PDF
          </Button>
        )}
      </div>
    </div>
  );
}
