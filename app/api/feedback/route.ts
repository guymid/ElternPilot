import { appendTrace, readState, runTime, updateState } from "@/lib/store/user";

// POST { runId, rating: "up" | "down", comment? } – human feedback on one agent answer.
// Stored on the chat message (for the UI) and as a trace event (durable, used by the Metrics tab).
export async function POST(req: Request) {
  const body = (await req.json()) as { runId?: string; rating?: string; comment?: string };
  const runId = String(body.runId ?? "");
  if (!/^run_[a-z0-9]+$/.test(runId) || (body.rating !== "up" && body.rating !== "down")) return Response.json({ error: "runId and rating (up|down) required" }, { status: 400 });
  const feedback = { rating: body.rating, comment: body.comment?.trim().slice(0, 1000) || undefined, at: new Date().toISOString() } as const;
  await updateState((s) => {
    const m = s.chat.find((c) => c.runId === runId && c.role === "assistant");
    if (m) m.feedback = feedback;
  });
  await appendTrace([{ runId, t: Math.max(0, Date.now() - runTime(runId)), type: "feedback", ...feedback }]);
  return Response.json(await readState());
}
