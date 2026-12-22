"use client";

import { useRef, useState } from "react";
import { createBrowserSupabase } from "@/lib/supabase/client";

export function MediaPathField({ name, value = "", folder = "works" }: { name: string; value?: string; folder?: string }) {
  const [path, setPath] = useState(value);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  async function upload() {
    const file = fileRef.current?.files?.[0];
    if (!file) {
      setStatus("Choose an image first.");
      return;
    }
    const supabase = createBrowserSupabase();
    if (!supabase) {
      setStatus("Connect Supabase before uploading.");
      return;
    }
    setBusy(true);
    setStatus("Uploading…");
    const safeName = file.name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-");
    const filePath = `${folder}/${crypto.randomUUID()}-${safeName}`;
    const { error } = await supabase.storage.from("artist-media").upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
    });
    setBusy(false);
    if (error) {
      setStatus(error.message);
      return;
    }
    setPath(filePath);
    setStatus("Uploaded. Save the content form to keep this path.");
  }

  return (
    <div className="media-field">
      <input type="hidden" name={name} value={path} />
      <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="media-file" />
      <button type="button" className="button button-quiet button-small" onClick={upload} disabled={busy}>{busy ? "Uploading…" : "Upload image"}</button>
      {path ? <code className="media-path">{path}</code> : <span className="field-hint">No image selected.</span>}
      {status ? <span className="field-hint" role="status">{status}</span> : null}
    </div>
  );
}
