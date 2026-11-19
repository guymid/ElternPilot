// AI review = deterministic checks (rules engine) + LLM reasoning grounded in retrieved
// "common mistakes" sources, returned as STRUCTURED OUTPUT.
import { z } from "zod";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { chatModel, costOf } from "../llm";
import { getSettings } from "../settings";
import { consistencyChecks } from "../form/checks";
import { searchPublic } from "../rag/store";
import { answersSummary } from "./tools";
import { estimatePlan } from "../form/estimate";
import { field10 } from "../form/planner";
import { applicants, parentName } from "../form/engine";
import type { Answers } from "../form/types";
import { pseudonymizerFor } from "../privacy/pii";

const schema = z.object({
  findings: z.array(
    z.object({
      level: z.enum(["error", "warning", "tip"]),
      title: z.string(),
      detail: z.string().describe("Explanation in English, 1-3 sentences"),
      stepId: z.string().optional().describe("Form step id where to fix it, e.g. 'income', 'plan', 'workAfter'"),
      citations: z.array(z.string()).describe("chunk ids from the provided sources that support this finding"),
    }),
  ),
  overall: z.string().describe("One-paragraph overall assessment"),
});

export async function aiReview(a: Answers) {
  const t0 = Date.now();
  const rules = consistencyChecks(a);
  const queries = ["häufige Fehler Elterngeldantrag", "common mistakes Elterngeld application documents missing", "Partnerschaftsbonus Voraussetzungen Teilzeit Nachweis", "Bemessungszeitraum Ausklammerung Mutterschaftsgeld Elterngeld Vorkind"];
  const hits = new Map<string, { id: string; title: string; kind: string; text: string; url: string; section?: string }>();
  let embCost = 0;
  for (const q of queries) {
    const r = await searchPublic(q, { k: 3 });
    embCost += r.embedding?.cost ?? 0;
    for (const h of r.hits) hits.set(h.chunk.id, { id: h.chunk.id, title: h.chunk.title, kind: h.chunk.kind, text: h.chunk.text.slice(0, 700), url: h.chunk.url, section: h.chunk.section });
  }
  const plan = Object.fromEntries(applicants(a).map((p) => [parentName(a, p), field10(a, p)]));
  const est = estimatePlan(a);
  const prompt = `ANSWERS (sensitive values masked):\n${JSON.stringify(answersSummary(a))}\n\nMONTH PLAN (field 10):\n${JSON.stringify(plan)}\n\nESTIMATE: ${JSON.stringify(est.perParent)}\n\nRULE ENGINE FINDINGS (already verified, do not repeat them verbatim):\n${rules.map((r) => `- ${r.level}: ${r.message}`).join("\n") || "none"}\n\nSOURCES:\n${[...hits.values()].map((h) => `[${h.id}] (${h.kind}) ${h.title} – ${h.section ?? ""}\n${h.text}`).join("\n\n")}`;
  const { mainModel } = await getSettings(); // the main model from Admin → Settings
  const model = chatModel({ model: mainModel, maxTokens: 5000, temperature: 0 }).withStructuredOutput(schema, { name: "application_review", includeRaw: true, method: "jsonSchema" });
  // Names, dates of birth, IDs … go out as placeholders and are put back into the findings (lib/privacy/pii.ts).
  const pii = pseudonymizerFor(a);
  const res = (await model.invoke([
    new SystemMessage(
      "You review a German Elterngeld application (Hessen) prepared by parents. Find ADDITIONAL risks beyond the rule-engine findings: plausibility problems, missed opportunities to get more Elterngeld (e.g. ElterngeldPlus with part-time work, partner months, sibling bonus, shifting the assessment period), missing documents, typical mistakes reported by other parents. Only use the provided sources for factual claims and cite their ids. Be concrete and concise. Max 6 findings, each detail under 50 words.",
    ),
    new HumanMessage(pii.pseudonymize(prompt)),
  ])) as { parsed: z.infer<typeof schema>; raw: { usage_metadata?: { input_tokens: number; output_tokens: number } } };
  const u = res.raw.usage_metadata;
  const cost = costOf(mainModel, u?.input_tokens ?? 0, u?.output_tokens ?? 0) + embCost;
  const citations = Object.fromEntries([...hits.values()].map((h) => [h.id, { title: h.title, url: h.url, kind: h.kind, section: h.section }]));
  return { rules, ai: pii.restoreDeep(res.parsed), citations, cost, ms: Date.now() - t0, tokens: u };
}
