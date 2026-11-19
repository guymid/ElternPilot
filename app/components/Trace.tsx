"use client";
import { SourceText } from "./SourceText";
import { useEffect, useMemo, useState } from "react";
import type { TraceEvent } from "@/lib/store/user";
import { Card, KindBadge, Markdown, fmtUSD, type Citation } from "./ui";

const EXPLAIN: Record<string, [string, string]> = {
  run_start: ["▶️ Run started", "The user's message is combined with the system prompt (role + rules), a context note (current step, masked answers), recent chat history and the JSON schemas of all tools."],
  llm_call: ["🧠 LLM call", "The language model reads all messages so far and decides: answer directly, or request one or more tool calls (function calling). Every call costs input + output tokens."],
  tool_call: ["🔧 Tool call", "The model produced a function name + JSON arguments. It cannot execute anything itself – our server code runs the function."],
  tool_result: ["📤 Tool result", "The function's output is sent back to the model as a ‘tool message’. The loop continues until the model answers without tool calls."],
  retrieval: ["📚 Retrieval (RAG)", "The query is turned into an embedding vector and compared with all chunk vectors. The best chunks become evidence the model can cite."],
  memory_write: ["🔒 Private memory write", "A user-specific fact was stored in the PRIVATE store (never in the public knowledge base)."],
  ui_action: ["🖥️ UI action", "The agent acted on the interface: moved the wizard or created suggestions that you must confirm (human-in-the-loop)."],
  web_research: ["🌐 Web research", "OpenRouter's web-search plugin found pages; the best ones were fetched, chunked, embedded and ADDED to the public knowledge base."],
  extraction: ["🧾 Document extraction", "A vision-capable model read the document and answered in a fixed JSON schema (structured output)."],
  review: ["✅ AI review", "Rules engine + retrieved sources + LLM with structured output."],
  judge_start: ["⚖️ Judge started", "The answer is already shown. A second model from a different vendor now checks it against the evidence of this run: retrieved chunks, tool results and known form answers."],
  judge: ["⚖️ LLM-as-judge", "The judge lists claims that are unsupported, contradicted or wrongly cited. Answers with no factual content are skipped to save cost. The verdict appears under the chat answer."],
  route: ["🧭 Model routing", "A semantic router embedded the question and compared it with example questions for each route: fast (cheap model for navigation/definitions), standard (default), strong (expensive model for multi-step planning). Uncertain cases are escalated; if a model fails, the call falls back to standard."],
  security: ["🛡️ Security (prompt injection)", "Untrusted text (web page, document, retrieved chunk) contained instructions aimed at the AI, or the answer contained a link to an unknown domain. It was blocked, dropped or removed before it could do harm."],
  privacy: ["🕶️ Privacy (pseudonymisation)", "Personal data was replaced with placeholders such as [NAME_1] or [IBAN_1] in everything sent to the LLM and embedding providers (message, context, history, tool results, judge evidence). The model answers with placeholders; the server swaps the real values back for the screen and for local tools. This table (the vault) never left the server."],
  feedback: ["🗳️ User feedback", "The user rated this answer. Ratings are compared with the LLM-as-judge verdict in the Metrics tab."],
  final: ["🏁 Final answer", "The final text, the sources it cites, total tokens and cost of this run."],
  error: ["⛔ Error", "Something failed – the agent reports it instead of guessing."],
};

export function Trace({ live }: { live: TraceEvent[] }) {
  const [stored, setStored] = useState<TraceEvent[]>([]);
  const [sel, setSel] = useState<string | null>(null);
  useEffect(() => {
    fetch("/api/traces").then((r) => r.json()).then((d) => setStored(d.events));
  }, [live.length]);
  const events = useMemo(() => {
    const seen = new Set(stored.map((e) => `${e.runId}-${e.t}-${e.type}`));
    return [...stored, ...live.filter((e) => !seen.has(`${e.runId}-${e.t}-${e.type}`))];
  }, [stored, live]);
  const runs = useMemo(() => {
    const m = new Map<string, TraceEvent[]>();
    for (const e of events) m.set(e.runId, [...(m.get(e.runId) ?? []), e]);
    return [...m.entries()].reverse();
  }, [events]);
  const current = sel ?? runs[0]?.[0];
  const evs = runs.find(([id]) => id === current)?.[1] ?? [];
  const runCost = (es: TraceEvent[]) => Number(es.find((e) => e.type === "final")?.cost ?? 0) + Number(es.find((e) => e.type === "judge")?.cost ?? 0);
  const totalCost = runs.reduce((s, [, es]) => s + runCost(es), 0);

  return (
    <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
      <div className="space-y-2">
        <Card className="p-3 text-sm">
          <div className="font-semibold">Agent runs</div>
          <div className="text-xs text-zinc-500">
            {runs.length} runs · total {fmtUSD(totalCost)}
          </div>
        </Card>
        <ul className="space-y-1">
          {runs.map(([id, es]) => {
            const start = es.find((e) => e.type === "run_start");
            return (
              <li key={id}>
                <button onClick={() => setSel(id)} className={`w-full rounded-lg px-2 py-1.5 text-left text-xs ${id === current ? "bg-teal-50 dark:bg-teal-950" : "hover:bg-zinc-100 dark:hover:bg-zinc-800"}`}>
                  <div className="line-clamp-2 font-medium">{String(start?.message ?? id)}</div>
                  <div className="text-zinc-500">
                    {es.filter((e) => e.type === "tool_call").length} tools · {es.filter((e) => e.type === "llm_call").length} LLM calls · {fmtUSD(runCost(es))}
                  </div>
                </button>
              </li>
            );
          })}
          {runs.length === 0 && <li className="text-sm text-zinc-500">No runs yet – ask ElternPilot something in the chat.</li>}
        </ul>
      </div>
      <div className="min-w-0 space-y-2">
        {evs.map((e, i) => (
          <EventCard key={i} e={e} />
        ))}
      </div>
    </div>
  );
}

function EventCard({ e }: { e: TraceEvent }) {
  const [title, explain] = EXPLAIN[e.type] ?? [e.type, ""];
  const body = (() => {
    switch (e.type) {
      case "run_start":
        return (
          <>
            <div className="text-sm">
              “{String(e.message)}” · model <code>{String(e.model)}</code>
              {typeof e.temperature === "number" ? <span className="text-xs text-zinc-500"> · temperature {e.temperature} · max {String(e.maxOutputTokens)} output tokens</span> : null}
            </div>
            {e.sentMessage ? <div className="text-xs text-zinc-500">sent to the model as: “{String(e.sentMessage)}”</div> : null}
            {Array.isArray(e.tools) && <div className="mt-1 text-xs text-zinc-500">Tools offered: {(e.tools as string[]).join(", ")}</div>}
            {e.contextNote ? <pre className="mt-1 max-h-40 overflow-auto whitespace-pre-wrap rounded bg-zinc-50 p-2 text-[11px] dark:bg-zinc-950">{String(e.contextNote)}</pre> : null}
          </>
        );
      case "llm_call":
        return (
          <>
            <div className="text-xs text-zinc-500">
              round {String(e.round)}
              {e.model ? <> · <code>{String(e.model)}</code></> : null} · {String(e.inputTokens)} in / {String(e.outputTokens)} out tokens · {String(e.ms)} ms
              {e.ttftMs !== undefined ? ` (first token after ${String(e.ttftMs)} ms)` : ""} · {fmtUSD(Number(e.cost))} · {String(e.messagesSent)} messages sent
            </div>
            {(e.toolCalls as { name: string; args: unknown }[]).length ? (
              <div className="mt-1 text-sm">
                Requested tools:{" "}
                {(e.toolCalls as { name: string }[]).map((t) => (
                  <code key={t.name} className="mr-1 rounded bg-zinc-100 px-1 dark:bg-zinc-800">
                    {t.name}
                  </code>
                ))}
              </div>
            ) : null}
            {e.text ? <p className="mt-1 line-clamp-6 text-sm text-zinc-700 dark:text-zinc-300">{String(e.text)}</p> : null}
          </>
        );
      case "tool_call":
        return (
          <>
            <pre className="overflow-auto rounded bg-zinc-50 p-2 text-[11px] dark:bg-zinc-950">
              {String(e.name)}({JSON.stringify(e.args, null, 1)})
            </pre>
            {e.executedWith ? <div className="mt-1 text-xs text-zinc-500">run locally with the real values: {JSON.stringify(e.executedWith)}</div> : null}
          </>
        );
      case "tool_result":
        return (
          <details>
            <summary className="cursor-pointer text-xs text-zinc-500">
              {String(e.name)} · {String(e.ms)} ms · {String(e.chars)} chars{e.pseudonymized ? " · personal data replaced" : ""} (click to expand)
            </summary>
            <pre className="mt-1 max-h-72 overflow-auto whitespace-pre-wrap rounded bg-zinc-50 p-2 text-[11px] dark:bg-zinc-950">{pretty(String(e.result))}</pre>
          </details>
        );
      case "retrieval":
        return (
          <>
            <div className="text-xs text-zinc-500">
              store: <b>{String(e.store)}</b> · query “{String(e.query)}”{e.searched ? ` · ${String(e.searched)} chunks compared` : ""}
              {(e.embedding as { cost?: number } | undefined)?.cost !== undefined ? ` · ${fmtUSD((e.embedding as { cost: number }).cost)}` : ""}
            </div>
            <table className="mt-1 w-full text-xs">
              <tbody>
                {(e.hits as { id: string; title: string; kind: string; score: number; vectorScore?: number; keywordScore?: number; preview?: string; url?: string }[]).map((h) => (
                  <tr key={h.id} className="border-t border-zinc-100 align-top dark:border-zinc-800">
                    <td className="py-1 pr-2 font-mono">{h.score?.toFixed?.(3)}</td>
                    <td className="pr-2">
                      <KindBadge kind={h.kind} />
                    </td>
                    <td>
                      <div className="font-medium">
                        {h.title} <span className="font-normal text-zinc-400">{h.id}</span>
                      </div>
                      {h.preview ? <SourceText id={h.id} text={h.preview} textClassName="line-clamp-2 text-zinc-500" /> : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        );
      case "route": {
        if (e.fallback)
          return (
            <div className="text-sm">
              ↪ fallback from <b>{String(e.from)}</b> to <b>{String(e.to)}</b> (<code>{String(e.model)}</code>) – {String(e.reason)}
            </div>
          );
        const scores = (e.scores ?? {}) as Record<string, number>;
        const max = Math.max(0.0001, ...Object.values(scores));
        return (
          <>
            <div className="text-sm">
              route <b>{String(e.route)}</b> → <code>{String(e.model)}</code>
              <span className="text-xs text-zinc-500">
                {" "}
                · {String(e.reason)} · {String(e.ms)} ms · {fmtUSD(Number(e.cost ?? 0))}
              </span>
            </div>
            {!e.override && (
              <div className="mt-1 space-y-0.5">
                {Object.entries(scores).map(([r, v]) => (
                  <div key={r} className="grid grid-cols-[5rem_1fr_3rem] items-center gap-2 text-xs" title={`mean similarity to the 3 closest ${r} examples`}>
                    <span>{r}</span>
                    <div className="h-2 rounded-r bg-zinc-100 dark:bg-zinc-800">
                      <div className={`h-full rounded-r ${r === e.route ? "bg-teal-600" : "bg-zinc-400"}`} style={{ width: `${(v / max) * 100}%` }} />
                    </div>
                    <span className="text-right tabular-nums">{v.toFixed(3)}</span>
                  </div>
                ))}
              </div>
            )}
          </>
        );
      }
      case "feedback":
        return (
          <div className="text-sm">
            {e.rating === "up" ? "👍 helpful" : "👎 not helpful"}
            {e.comment ? <span className="text-zinc-600 dark:text-zinc-400"> – “{String(e.comment)}”</span> : null}
          </div>
        );
      case "security": {
        const scan = e.scan as { heuristics?: { label: string; excerpt: string }[]; classifier?: { verdict: string; reason: string; evidence: string } } | undefined;
        const matches = (e.matches as { label: string; excerpt: string }[] | undefined) ?? scan?.heuristics ?? [];
        const dropped = (e.dropped as { id: string; title: string; matches: { label: string }[] }[] | undefined) ?? [];
        return (
          <div className="space-y-1 text-sm">
            <div>
              <span className="rounded bg-red-100 px-1.5 py-0.5 text-[11px] font-semibold text-red-800 dark:bg-red-950 dark:text-red-200">{String(e.stage)}</span> {String(e.action)}
              {e.url || e.file ? <span className="text-xs text-zinc-500"> · {String(e.url ?? e.file)}</span> : null}
            </div>
            {dropped.map((d) => (
              <div key={d.id} className="text-xs">
                dropped <code>{d.id}</code> ({d.title}): {d.matches.map((m) => m.label).join(", ")}
              </div>
            ))}
            {Array.isArray(e.removed) && <div className="text-xs">removed: {(e.removed as string[]).join(", ")}</div>}
            {matches.map((m, k) => (
              <div key={k} className="text-xs">
                <b>{m.label}</b>: <span className="text-zinc-500">“{m.excerpt}”</span>
              </div>
            ))}
            {scan?.classifier && (
              <div className="text-xs">
                classifier: <b>{scan.classifier.verdict}</b> – {scan.classifier.reason}
              </div>
            )}
          </div>
        );
      }
      case "privacy": {
        const ents = (e.entities ?? []) as { placeholder: string; kind: string; value: string; source: string; replaced: number }[];
        if (!e.enabled) return <div className="text-xs text-zinc-500">switched off (default; set ELTERNPILOT_PSEUDONYMIZE=1 to enable) – real values were sent.</div>;
        const used = ents.filter((x) => x.replaced > 0);
        return (
          <>
            <div className="text-xs text-zinc-500">
              {String(e.replaced)} replacements · {used.length} of {ents.length} known personal values appeared in text sent to a model
            </div>
            {used.length > 0 && (
              <table className="mt-1 text-xs">
                <tbody>
                  {used.map((x) => (
                    <tr key={x.placeholder} className="border-t border-zinc-100 dark:border-zinc-800">
                      <td className="py-0.5 pr-3 font-mono">{x.placeholder}</td>
                      <td className="pr-3">{x.value}</td>
                      <td className="pr-3 text-zinc-500">{x.source === "detected" ? "found in text" : "from your answers"}</td>
                      <td className="text-right tabular-nums text-zinc-500">{x.replaced}×</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        );
      }
      case "judge_start":
        return (
          <div className="text-xs text-zinc-500">
            why: {String(e.reason)} · {String(e.evidenceChars)} chars of evidence sent
          </div>
        );
      case "judge": {
        if (e.skipped) return <div className="text-xs text-zinc-500">skipped – {String(e.reason)}</div>;
        if (e.error) return <div className="text-xs text-red-600">judge failed (answer unaffected): {String(e.error)}</div>;
        const issues = (e.issues ?? []) as { quote: string; type: string; explanation: string }[];
        const color = e.verdict === "grounded" ? "text-teal-700 dark:text-teal-400" : e.verdict === "partly" ? "text-amber-700 dark:text-amber-400" : "text-red-700 dark:text-red-400";
        return (
          <>
            <div className="text-xs text-zinc-500">
              model <code>{String(e.model)}</code> · {fmtUSD(Number(e.cost))} · {String(e.ms)} ms · {String(e.evidenceChars)} chars of evidence
            </div>
            <div className={`mt-1 text-sm font-medium ${color}`}>verdict: {String(e.verdict)}</div>
            <p className="text-sm">{String(e.summary)}</p>
            {issues.length > 0 && (
              <ul className="mt-1 list-disc space-y-0.5 pl-5 text-xs">
                {issues.map((it, k) => (
                  <li key={k}>
                    <b>{it.type}</b>: “{it.quote}” – {it.explanation}
                  </li>
                ))}
              </ul>
            )}
          </>
        );
      }
      case "final":
        return (
          <>
            <div className="text-xs text-zinc-500">
              {e.tokensIn !== undefined ? `${String(e.tokensIn)} in / ${String(e.tokensOut)} out tokens · ` : ""}
              {fmtUSD(Number(e.cost))} · {((Number(e.ms) || 0) / 1000).toFixed(1)} s
              {e.ttftMs !== undefined ? ` · answer visible after ${(Number(e.ttftMs) / 1000).toFixed(1)} s (streaming)` : ""}
              {e.route ? ` · route ${String(e.route)}` : ""}
              {e.baselineCost !== undefined && Math.abs(Number(e.baselineCost) - Number(e.cost)) > 0.00001 ? ` · on the standard model: ${fmtUSD(Number(e.baselineCost))}` : ""}
            </div>
            <div className="mt-1">
              <Markdown text={String(e.text ?? "")} citations={(e.citations ?? {}) as Record<string, Citation>} />
            </div>
          </>
        );
      default: {
        const { runId: _r, t: _t, type: _ty, ...rest } = e;
        return <pre className="max-h-60 overflow-auto whitespace-pre-wrap rounded bg-zinc-50 p-2 text-[11px] dark:bg-zinc-950">{JSON.stringify(rest, null, 1)}</pre>;
      }
    }
  })();
  return (
    <Card className="p-3">
      <div className="mb-1 flex items-center justify-between">
        <span className="font-medium">{title}</span>
        <span className="text-[11px] text-zinc-400">+{(e.t / 1000).toFixed(2)} s</span>
      </div>
      {explain && <p className="mb-1.5 text-xs text-violet-700 dark:text-violet-300">{explain}</p>}
      {body}
    </Card>
  );
}

function pretty(s: string) {
  try {
    return JSON.stringify(JSON.parse(s), null, 1);
  } catch {
    return s;
  }
}
