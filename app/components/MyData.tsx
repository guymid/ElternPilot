"use client";
import { useEffect, useState } from "react";
import { findField } from "@/lib/form/engine";
import type { AppApi } from "./useAppState";
import { Button, Card, Explainer } from "./ui";

type Fact = { id: string; text: string; source: string; createdAt: string; parent?: string };

export function MyData({ api, onStartOver }: { api: AppApi; onStartOver: () => Promise<void> }) {
  const s = api.state!;
  const [facts, setFacts] = useState<Fact[]>([]);
  const [note, setNote] = useState("");
  const load = () => fetch("/api/memory").then((r) => r.json()).then((d) => setFacts(d.facts));
  useEffect(() => {
    load();
  }, [s.uploads.length, s.chat.length]);
  const entries = Object.entries(s.answers).filter(([, v]) => v !== "" && v !== null && v !== undefined);

  return (
    <div className="space-y-4">
      <Explainer title="Where is my data and who sees it?">
        <p>
          Everything specific to you is stored <b>locally</b> under your (demo) user name in <code>.data/users/</code> (git-ignored): answers, uploads, private memory, chat, traces and the step you were on. It is saved automatically, survives restarts and is never added to the public knowledge base. Logging in with the same name loads it again.
        </p>
        <p>
          When the agent works, the relevant parts are sent to the LLM via OpenRouter. Sensitive identifiers (tax ID, IBAN, insurance number) are <b>masked</b> before being sent (see the context note in the Agent Trace); they are only inserted into the PDF locally.
        </p>
      </Explainer>

      <Card>
        <div className="mb-2 flex items-center justify-between">
          <h3 className="font-semibold">🔒 Private memory ({facts.length})</h3>
        </div>
        <p className="mb-2 text-xs text-zinc-500">A small private vector store: facts from chat and document summaries. The agent searches it with the tool <code>search_user_memory</code>.</p>
        <form
          className="mb-2 flex gap-2"
          onSubmit={async (e) => {
            e.preventDefault();
            if (!note.trim()) return;
            const r = await fetch("/api/memory", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: note }) }).then((x) => x.json());
            setFacts(r.facts);
            setNote("");
          }}
        >
          <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add a private note, e.g. “Ben's contract ends on 31.12.2026”" className="flex-1 rounded-lg border border-zinc-300 px-3 py-1.5 text-sm dark:border-zinc-700 dark:bg-zinc-950" />
          <Button type="submit">Add</Button>
        </form>
        <ul className="divide-y divide-zinc-100 text-sm dark:divide-zinc-800">
          {facts.map((f) => (
            <li key={f.id} className="flex items-start gap-2 py-1.5">
              <span className="flex-1">
                {f.text}
                <span className="block text-[11px] text-zinc-400">
                  {f.source} · {new Date(f.createdAt).toLocaleString()}
                </span>
              </span>
              <button
                className="text-xs text-red-600"
                onClick={async () => {
                  const r = await fetch(`/api/memory?id=${f.id}`, { method: "DELETE" }).then((x) => x.json());
                  setFacts(r.facts);
                }}
              >
                delete
              </button>
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <h3 className="mb-2 font-semibold">📝 Your answers ({entries.length})</h3>
        <div className="max-h-[420px] overflow-auto">
          <table className="w-full text-xs">
            <tbody>
              {entries.map(([k, v]) => (
                <tr key={k} className="border-t border-zinc-100 align-top dark:border-zinc-800">
                  <td className="py-1 pr-2 font-mono text-zinc-500">{k}</td>
                  <td className="pr-2">{findField(k)?.field.label ?? ""}</td>
                  <td className="break-all">{typeof v === "object" ? JSON.stringify(v).slice(0, 160) : String(v)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <h3 className="mb-2 font-semibold">📜 Suggestion history</h3>
        <ul className="space-y-1 text-xs">
          {s.proposals
            .slice()
            .reverse()
            .slice(0, 30)
            .map((p) => (
              <li key={p.id}>
                <span className={p.status === "accepted" ? "text-teal-700" : p.status === "rejected" ? "text-red-600" : "text-amber-700"}>{p.status}</span> · {p.label} = {JSON.stringify(p.value)} <span className="text-zinc-400">({p.origin}: {p.reason})</span>
              </li>
            ))}
          {s.proposals.length === 0 && <li className="text-zinc-500">No suggestions yet.</li>}
        </ul>
      </Card>

      <Card className="border-red-200 dark:border-red-900">
        <h3 className="font-semibold text-red-700 dark:text-red-400">Delete everything</h3>
        <p className="mb-2 text-sm text-zinc-600 dark:text-zinc-400">Removes all answers, uploads, private memory, chat and traces from this computer. The public knowledge base is kept.</p>
        <Button
          variant="danger"
          onClick={async () => {
            if (confirm("Delete ALL your local data (answers, uploads, memory, chat, traces)?")) {
              await onStartOver();
            }
          }}
        >
          Delete all my data
        </Button>
      </Card>
    </div>
  );
}
