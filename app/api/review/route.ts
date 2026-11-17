import { aiReview } from "@/lib/agent/review";
import { appendTrace, newId, readState } from "@/lib/store/user";

export async function POST() {
  const { answers } = await readState();
  let r;
  try {
    r = await aiReview(answers);
  } catch (e) {
    return Response.json({ error: (e as Error).message }, { status: 502 });
  }
  const runId = newId("review");
  await appendTrace([
    { runId, t: 0, type: "run_start", message: "AI review of the application", model: "structured output", step: "review" },
    { runId, t: r.ms, type: "review", rules: r.rules.length, findings: r.ai.findings.length, tokens: r.tokens, cost: r.cost },
    { runId, t: r.ms, type: "final", text: r.ai.overall, cost: r.cost, ms: r.ms, citations: r.citations },
  ]);
  return Response.json(r);
}
