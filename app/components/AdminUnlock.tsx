"use client";
// Password prompt for the admin area (opened by the 🛠️ Admin button). The password is checked on the server.
import { useEffect, useRef, useState } from "react";
import { Button } from "./ui";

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
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-xl border border-zinc-200 bg-white p-0 text-zinc-900 shadow-xl backdrop:bg-black/40 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
    >
      <form onSubmit={submit} className="space-y-3 p-5">
        <div>
          <h2 id="admin-unlock-title" className="text-lg font-semibold">
            🛠️ Admin access
          </h2>
          <p className="text-xs text-zinc-500">Enter the admin password to open the admin tabs: knowledge base, agent trace, metrics, security and settings.</p>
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
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 dark:border-zinc-700 dark:bg-zinc-950"
          />
        </label>
        {error ? (
          <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
            ⚠️ {error}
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
