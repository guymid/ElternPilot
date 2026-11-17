import { loadAll, searchPublic } from "@/lib/rag/store";
import { SOURCES, type SourceKind } from "@/lib/rag/sources";

// GET /api/rag?q=...            → hybrid search with score breakdown (embedding only, no LLM)
//   &kinds=community             → only these source kinds (comma-separated)
//   &advice=1                    → skip sources marked noAdvice (e.g. the closed forum's farewell page)
// GET /api/rag?sources=1        → list of sources with chunk counts
// GET /api/rag?source=<id>      → chunks of one source
// GET /api/rag?chunk=<id>       → one chunk
export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const q = sp.get("q");
  if (q) {
    const kinds = sp.get("kinds")?.split(",").filter(Boolean) as SourceKind[] | undefined;
    const { index } = await loadAll();
    const sourceIds = sp.get("advice") ? index.sources.filter((x) => !SOURCES.find((d) => d.id === x.id)?.noAdvice).map((x) => x.id) : undefined;
    const r = await searchPublic(q, { k: Number(sp.get("k") ?? 6), minTrust: sp.get("official") ? 2 : undefined, kinds, sourceIds });
    return Response.json(r);
  }
  const { index } = await loadAll();
  if (sp.get("sources")) {
    return Response.json({ model: index.model, dims: index.dims, createdAt: index.createdAt, totalChunks: index.chunks.length, sources: index.sources });
  }
  const source = sp.get("source");
  if (source) return Response.json({ chunks: index.chunks.filter((c) => c.sourceId === source) });
  const chunk = sp.get("chunk");
  if (chunk) return Response.json({ chunk: index.chunks.find((c) => c.id === chunk) ?? null });
  return Response.json({ error: "missing parameter" }, { status: 400 });
}
