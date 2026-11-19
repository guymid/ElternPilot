"use client";
import { useEffect, useState } from "react";
import { Button, Card, Explainer, KindBadge, fmtUSD } from "./ui";
import { SourceText } from "./SourceText";

type Source = { id: string; title: string; url: string; kind: string; trust: number; lang: string; chunkCount: number; fetchedAt: string; note?: string; addedBy?: string };
type Chunk = { id: string; title: string; url: string; kind: string; section?: string; page?: number; text: string; trust: number };
type Hit = { chunk: Chunk; score: number; vectorScore: number; keywordScore: number; trustBonus: number };

export function RagExplorer() {
  const [meta, setMeta] = useState<{ model: string; dims: number; createdAt: string; totalChunks: number; sources: Source[] } | null>(null);
  const [sel, setSel] = useState<string | null>(null);
  const [chunks, setChunks] = useState<Chunk[]>([]);
  const [kind, setKind] = useState<string>("all");
  const [q, setQ] = useState("How long can I receive ElterngeldPlus?");
  const [official, setOfficial] = useState(false);
  const [hits, setHits] = useState<Hit[] | null>(null);
  const [searchInfo, setSearchInfo] = useState<{ cost?: number; ms?: number; tokens?: number } | null>(null);
  const [ev, setEv] = useState<Record<string, unknown> | null>(null);
  const [evBusy, setEvBusy] = useState<string | null>(null);

  const loadMeta = () => fetch("/api/rag?sources=1").then((r) => r.json()).then(setMeta);
  useEffect(() => {
    loadMeta();
  }, []);
  useEffect(() => {
    if (sel) fetch(`/api/rag?source=${encodeURIComponent(sel)}`).then((r) => r.json()).then((d) => setChunks(d.chunks));
  }, [sel]);

  const search = async () => {
    const r = await fetch(`/api/rag?q=${encodeURIComponent(q)}&k=8${official ? "&official=1" : ""}`).then((x) => x.json());
    setHits(r.hits);
    setSearchInfo({ cost: r.embedding?.cost, ms: r.embedding?.ms, tokens: r.embedding?.tokens });
  };
  const runEval = async (mode: "retrieval" | "retrieval-en" | "answers") => {
    setEvBusy(mode);
    const body = mode === "answers" ? { mode: "answers" } : { mode: "retrieval", bilingual: mode === "retrieval" };
    setEv({ mode, ...(await fetch("/api/eval", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).then((r) => r.json())) });
    setEvBusy(null);
  };

  const sources = (meta?.sources ?? []).filter((s) => kind === "all" || s.kind === kind || (kind === "agent" && s.addedBy === "agent"));
  const maxScore = Math.max(0.0001, ...(hits ?? []).map((h) => h.score));

  return (
    <div className="space-y-4">
      <Card>
        <h2 className="text-lg font-semibold">Knowledge base (RAG)</h2>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          <b>Retrieval-Augmented Generation</b>: instead of relying on what the language model memorised, ElternPilot first <i>retrieves</i> relevant passages from trusted documents and gives them to the model, which must cite them. This page shows exactly what is in the knowledge base.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
          {["Sources (web pages, PDFs)", "Clean & split into chunks (~1,100 chars)", `Embeddings (${meta?.model ?? "…"}, ${meta?.dims ?? "…"} dims)`, "Vector store (rag/public/*.bin)", "Query → embedding", "Similarity + keywords + trust", "Top-k chunks → LLM prompt", "Answer with [[citations]]"].map((t, i, arr) => (
            <span key={t} className="flex items-center gap-1.5">
              <span className="rounded-lg border border-zinc-300 bg-zinc-50 px-2 py-1 dark:border-zinc-700 dark:bg-zinc-800">{t}</span>
              {i < arr.length - 1 && <span className="text-zinc-400">→</span>}
            </span>
          ))}
        </div>
        {meta && (
          <div className="mt-3 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
            <Stat label="Sources" value={meta.sources.length} />
            <Stat label="Chunks" value={meta.totalChunks} />
            <Stat label="Official / law / form" value={meta.sources.filter((s) => s.kind !== "community").length} />
            <Stat label="Experience reports" value={meta.sources.filter((s) => s.kind === "community").length} />
          </div>
        )}
        <div className="mt-3">
          <Explainer title="Public knowledge vs. your private data">
            <p>
              This index contains only <b>public</b> documents (law, official forms and information, community experience). Your own answers, uploads and notes live in a separate <b>private store</b> (tab “My data”) with its own retriever – they are never written into this index. When the agent researches the web, the new page is added here, marked “added by agent”.
            </p>
          </Explainer>
        </div>
      </Card>

      <Card>
        <h3 className="mb-2 font-semibold">🔎 Search playground</h3>
        <form
          className="flex flex-wrap gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            search();
          }}
        >
          <input value={q} onChange={(e) => setQ(e.target.value)} className="min-w-[240px] flex-1 rounded-lg border border-zinc-300 px-3 py-1.5 text-sm dark:border-zinc-700 dark:bg-zinc-950" />
          <label className="flex items-center gap-1 text-xs">
            <input type="checkbox" checked={official} onChange={(e) => setOfficial(e.target.checked)} /> official only
          </label>
          <Button variant="primary" type="submit">
            Search
          </Button>
        </form>
        {searchInfo && (
          <div className="mt-2 text-xs text-zinc-500">
            Query embedded in {searchInfo.ms} ms · {searchInfo.tokens} tokens · {fmtUSD(searchInfo.cost)} · score = cosine similarity + 0.12 × keyword overlap + trust bonus. Try asking in German and English – the multilingual embedding model maps both into the same vector space.
          </div>
        )}
        {hits && (
          <ul className="mt-3 space-y-2">
            {hits.map((h) => (
              <li key={h.chunk.id} className="rounded-lg border border-zinc-200 p-2.5 text-sm dark:border-zinc-800">
                <div className="flex flex-wrap items-center gap-2">
                  <KindBadge kind={h.chunk.kind} />
                  <a href={h.chunk.url} target="_blank" rel="noreferrer" className="font-medium hover:underline">
                    {h.chunk.title}
                  </a>
                  <span className="text-xs text-zinc-400">{h.chunk.id}</span>
                </div>
                <div className="mt-1.5 flex h-2 overflow-hidden rounded bg-zinc-100 dark:bg-zinc-800" title={`vector ${h.vectorScore} · keyword ${h.keywordScore} · trust ${h.trustBonus}`}>
                  <div className="bg-teal-600" style={{ width: `${(h.vectorScore / maxScore) * 100}%` }} />
                  <div className="bg-amber-500" style={{ width: `${((0.12 * h.keywordScore) / maxScore) * 100}%` }} />
                  <div className="bg-violet-500" style={{ width: `${(h.trustBonus / maxScore) * 100}%` }} />
                </div>
                <div className="mt-0.5 text-[11px] text-zinc-500">
                  score {h.score} = <span className="text-teal-700">vector {h.vectorScore}</span> + <span className="text-amber-700">keyword {h.keywordScore}×0.12</span> + <span className="text-violet-700">trust {h.trustBonus}</span>
                </div>
                <SourceText id={h.chunk.id} text={h.chunk.text} section={h.chunk.section} className="mt-1" textClassName="line-clamp-4 text-xs text-zinc-600 dark:text-zinc-400" />
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold">📚 Sources</h3>
          <div className="flex gap-1 text-xs">
            {["all", "law", "official", "form", "community", "agent"].map((k) => (
              <button key={k} onClick={() => setKind(k)} className={`rounded-full px-2.5 py-1 ${kind === k ? "bg-teal-700 text-white" : "bg-zinc-100 dark:bg-zinc-800"}`}>
                {k === "agent" ? "added by agent" : k}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-xs text-zinc-500">
              <tr>
                <th className="py-1">Source</th>
                <th>Type</th>
                <th>Trust</th>
                <th>Lang</th>
                <th>Chunks</th>
              </tr>
            </thead>
            <tbody>
              {sources.map((s) => (
                <tr key={s.id} className={`cursor-pointer border-t border-zinc-100 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800/50 ${sel === s.id ? "bg-teal-50 dark:bg-teal-950" : ""}`} onClick={() => setSel(s.id)}>
                  <td className="py-1.5 pr-2">
                    <div className="font-medium">{s.title}</div>
                    <a href={s.url} target="_blank" rel="noreferrer" className="text-xs text-sky-700 hover:underline dark:text-sky-300" onClick={(e) => e.stopPropagation()}>
                      {s.url.replace(/^https?:\/\//, "").slice(0, 60)}
                    </a>
                    {s.note && <div className="text-xs text-zinc-500">{s.note}</div>}
                  </td>
                  <td>
                    <KindBadge kind={s.kind} />
                    {s.addedBy === "agent" && <div className="text-[10px] text-violet-600">added by agent</div>}
                  </td>
                  <td>{"★".repeat(s.trust)}</td>
                  <td>{s.lang}</td>
                  <td>{s.chunkCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {sel && (
          <div className="mt-4">
            <h4 className="mb-2 text-sm font-semibold">
              Chunks of “{sel}” ({chunks.length}) – this is exactly what the model can see
            </h4>
            <div className="max-h-[480px] space-y-2 overflow-y-auto pr-1">
              {chunks.map((c) => (
                <div key={c.id} className="rounded-lg bg-zinc-50 p-2.5 text-xs dark:bg-zinc-800/60">
                  <div className="mb-1 flex flex-wrap items-center gap-2 text-zinc-500">
                    <span className="font-mono">{c.id}</span>
                    <a href={c.url} target="_blank" rel="noreferrer" className="text-sky-700 hover:underline dark:text-sky-300">
                      open ↗
                    </a>
                  </div>
                  <SourceText id={c.id} text={c.text} section={c.section} />
                </div>
              ))}
            </div>
          </div>
        )}
      </Card>

      <Card>
        <h3 className="mb-1 font-semibold">🧪 Evaluation</h3>
        <p className="mb-2 text-sm text-zinc-600 dark:text-zinc-400">
          How good is retrieval? 10 test questions with expected sources/keywords (<code>rag/eval/questions.json</code>). <b>Hit rate</b> = an expected source is in the top 5; <b>MRR</b> = how high it ranks; <b>keyword coverage</b> = expected facts present. The answer eval uses <b>LLM-as-judge</b> to rate faithfulness to the retrieved context.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => runEval("retrieval")} disabled={!!evBusy}>
            {evBusy === "retrieval" ? "Running…" : "Retrieval eval (EN + DE queries)"}
          </Button>
          <Button onClick={() => runEval("retrieval-en")} disabled={!!evBusy}>
            {evBusy === "retrieval-en" ? "Running…" : "Retrieval eval (English only)"}
          </Button>
          <Button onClick={() => runEval("answers")} disabled={!!evBusy}>
            {evBusy === "answers" ? "Running…" : "Answer eval (LLM-as-judge, ~$0.01)"}
          </Button>
        </div>
        {ev && (
          <div className="mt-3 text-sm">
            <div className="flex flex-wrap gap-3">
              {"hitRate" in ev && <Stat label="Hit rate @5" value={`${Math.round(Number(ev.hitRate) * 100)} %`} />}
              {"mrr" in ev && <Stat label="MRR" value={String(ev.mrr)} />}
              {"keywordCoverage" in ev && <Stat label="Keyword coverage" value={`${Math.round(Number(ev.keywordCoverage) * 100)} %`} />}
              {"faithful" in ev && <Stat label="Faithfulness (1-5)" value={String(ev.faithful)} />}
              {"relevant" in ev && <Stat label="Relevance (1-5)" value={String(ev.relevant)} />}
              <Stat label="Cost" value={fmtUSD(Number(ev.cost))} />
            </div>
            {"judgeModel" in ev && (
              <p className="mt-2 text-xs text-zinc-500">
                Answers by <code>{String(ev.answerModel)}</code> (main model), graded by <code>{String(ev.judgeModel)}</code> (evaluation model) – both are set in Under the hood → Settings.
              </p>
            )}
            <table className="mt-2 w-full text-xs">
              <tbody>
                {(ev.rows as Record<string, unknown>[]).map((r, i) => (
                  <tr key={i} className="border-t border-zinc-100 align-top dark:border-zinc-800">
                    <td className="py-1 pr-2">{String(r.question)}</td>
                    <td className="pr-2">{"hit" in r ? (r.hit ? `✓ rank ${r.rank}` : "✗") : `faithful ${r.faithful} · relevant ${r.relevant}`}</td>
                    <td className="text-zinc-500">{"top" in r ? (r.top as string[]).join(", ") : String(r.comment)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg bg-zinc-50 px-3 py-2 dark:bg-zinc-800/60">
      <div className="text-[11px] uppercase tracking-wide text-zinc-500">{label}</div>
      <div className="text-lg font-semibold">{value}</div>
    </div>
  );
}
