"use client";
// DEMO login screen: any user name and any password are accepted. The name selects the saved data.
import { useState } from "react";

export function Login({ onLogin }: { onLogin: (user: string, resumed: boolean) => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return setError("Please enter a user name.");
    setBusy(true);
    setError(null);
    try {
      const r = await fetch("/api/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username, password }) });
      const d = (await r.json()) as { user?: string; resumed?: boolean; error?: string };
      if (!r.ok || !d.user) throw new Error(d.error ?? "Login failed");
      onLogin(d.user, !!d.resumed);
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  };

  const input = "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 dark:border-zinc-700 dark:bg-zinc-950";
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div>
          <div className="text-2xl font-bold tracking-tight">
            <span className="text-teal-700 dark:text-teal-400">Eltern</span>Pilot
          </div>
          <div className="text-xs text-zinc-500">AI assistant for the Hessen Elterngeld application · learning project</div>
        </div>
        <label className="block space-y-1 text-sm font-medium">
          <span>Username</span>
          <input className={input} value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" autoFocus maxLength={60} />
        </label>
        <label className="block space-y-1 text-sm font-medium">
          <span>Password</span>
          <input className={input} type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
        </label>
        {error ? <div className="text-sm text-red-600">{error}</div> : null}
        <button type="submit" disabled={busy} className="w-full rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800 disabled:opacity-60">
          {busy ? "Logging in…" : "Log in"}
        </button>
        <p className="rounded-lg bg-amber-50 p-2.5 text-xs leading-relaxed text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
          <b>Demonstration login.</b> Any name and any password are accepted, and the password is not checked or stored. Your application is saved automatically under your user name. Log in with the same name later to continue where you left off. Anyone using the same name on this computer sees the same data, so don&apos;t enter real personal data.
        </p>
      </form>
    </div>
  );
}
