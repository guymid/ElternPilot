"use client";
// Password prompt for the admin area (opened from “Admin area” in the user menu, or a link to an admin page).
// The password is checked on the server.
import { useEffect, useRef, useState } from "react";
import { Button, Icon } from "./ui";

export function AdminUnlock({ onClose, onUnlocked }: { onClose: () => void; onUnlocked: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // showModal() gives the focus trap, the backdrop and Esc-to-close; the guard is for React's double effect run in dev
    if (dialog.current && !dialog.current.open) dialog.current.showModal();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return setError("Please enter the admin password.");
    setBusy(true);
    setError(null);
    try {
      const r = await fetch("/api/admin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      if (r.ok) return onUnlocked();
      const d = (await r.json().catch(() => ({}))) as { error?: string };
      setError(d.error ?? "The password could not be checked.");
    } catch {
      setError("The password could not be checked – is the server running?");
    }
    setBusy(false);
    setPassword("");
    input.current?.focus();
  };

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && onClose()} // click on the backdrop
      aria-labelledby="admin-unlock-title"
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-card border border-line bg-surface-raised p-0 text-foreground shadow-xl backdrop:bg-black/40"
    >
      <form onSubmit={submit} className="space-y-3 p-5">
        <div>
          <h2 id="admin-unlock-title" className="flex items-center gap-2 text-section font-semibold">
            <Icon name="lock" className="h-5 w-5 text-warning" /> Admin area
          </h2>
          <p className="mt-1 text-sm text-muted">Enter the admin password to open the “Under the hood” pages: How it works, Agent trace, Knowledge (RAG), Metrics, Security and Settings.</p>
        </div>
        <label className="block space-y-1 text-sm font-medium">
          <span>Admin password</span>
          <input
            ref={input}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
            autoComplete="off"
            aria-invalid={!!error}
            className="w-full rounded-lg border border-line-strong bg-surface px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 aria-[invalid=true]:border-danger"
          />
        </label>
        {error ? (
          <div role="alert" className="flex items-start gap-2 rounded-lg border border-red-200 bg-danger-soft px-3 py-2 text-sm text-danger dark:border-red-900">
            <Icon name="alert" className="mt-0.5" /> {error}
          </div>
        ) : null}
        <div className="flex justify-end gap-2">
          <Button onClick={onClose} disabled={busy}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={busy}>
            {busy ? "Checking…" : "Unlock"}
          </Button>
        </div>
      </form>
    </dialog>
  );
}
