// Evaluation: (1) retrieval quality (hit rate / keyword coverage, no LLM – almost free)
//             (2) answer quality: RAG answer + LLM-as-judge for faithfulness (costs a little).
import { promises as fs } from "fs";
import path from "path";
import { z } from "zod";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { searchPublic, type SearchHit } from "../rag/store";
import { chatModel, costOf } from "../llm";
import { getSettings } from "../settings";

export interface EvalQ {
  q: string;
  q_de: string;
  expectSources: string[];
  expectKeywords: string[];
}

export async function loadQuestions(): Promise<EvalQ[]> {
  return JSON.parse(await fs.readFile(path.join(process.cwd(), "rag", "eval", "questions.json"), "utf8"));
}

export async function retrieve(q: EvalQ, k: number, bilingual: boolean) {
  const runs = bilingual ? [q.q, q.q_de] : [q.q];
  const map = new Map<string, SearchHit>();
  let cost = 0;
  for (const x of runs) {
    const r = await searchPublic(x, { k });
    cost += r.embedding?.cost ?? 0;
    for (const h of r.hits) if (!map.has(h.chunk.id) || map.get(h.chunk.id)!.score < h.score) map.set(h.chunk.id, h);
  }
  return { hits: [...map.values()].sort((a, b) => b.score - a.score).slice(0, k), cost };
}

export async function evalRetrieval(k = 5, bilingual = true) {
  const qs = await loadQuestions();
  const rows = [];
  let cost = 0;
  for (const q of qs) {
    const { hits, cost: c } = await retrieve(q, k, bilingual);
    cost += c;
    const rank = hits.findIndex((h) => q.expectSources.includes(h.chunk.sourceId));
    const text = hits.map((h) => h.chunk.text).join(" ").toLowerCase();
    const kw = q.expectKeywords.length ? q.expectKeywords.filter((w) => text.includes(w.toLowerCase())).length / q.expectKeywords.length : 1;
    rows.push({ question: q.q, hit: rank >= 0, rank: rank + 1, mrr: rank >= 0 ? 1 / (rank + 1) : 0, keywordCoverage: Math.round(kw * 100) / 100, top: hits.slice(0, 3).map((h) => `${h.chunk.id} (${h.score})`) });
  }
  const n = rows.length;
  return {
    k,
    bilingual,
    hitRate: rows.filter((r) => r.hit).length / n,
    mrr: Math.round((rows.reduce((s, r) => s + r.mrr, 0) / n) * 100) / 100,
    keywordCoverage: Math.round((rows.reduce((s, r) => s + r.keywordCoverage, 0) / n) * 100) / 100,
    cost,
    rows,
  };
}

/** The plain RAG answer used by the evaluations: answer ONLY from the retrieved chunks (also used by scripts/export-eval.ts). */
export async function ragAnswer(question: string, hits: SearchHit[]) {
  const context = hits.map((h) => `[${h.chunk.id}] ${h.chunk.text.slice(0, 700)}`).join("\n\n");
  const model = (await getSettings()).mainModel; // Admin → Settings: the main model writes the answers
  const ans = await chatModel({ model, maxTokens: 350, temperature: 0 }).invoke([
    new SystemMessage("Answer the question about German Elterngeld in max 80 words using ONLY the context. Cite ids like [[id]]."),
    new HumanMessage(`Question: ${question}\n\nContext:\n${context}`),
  ]);
  const u = ans.usage_metadata;
  return { answer: String(ans.content), context, model, inputTokens: u?.input_tokens ?? 0, outputTokens: u?.output_tokens ?? 0, cost: costOf(model, u?.input_tokens ?? 0, u?.output_tokens ?? 0) };
}

const judgeSchema = z.object({
  faithful: z.number().min(1).max(5).describe("Are all claims supported by the context? 5 = fully"),
  relevant: z.number().min(1).max(5).describe("Does it answer the question? 5 = fully"),
  comment: z.string(),
});

export async function evalAnswers(limit = 4) {
  // Admin → Settings: the main model writes the answers, the evaluation model grades them.
  const { mainModel, evalModel } = await getSettings();
  const qs = (await loadQuestions()).slice(0, limit);
  const rows = [];
  let cost = 0;
  for (const q of qs) {
    const { hits, cost: c } = await retrieve(q, 5, true);
    cost += c;
    const { answer, context, cost: c1 } = await ragAnswer(q.q, hits);
    cost += c1;
    const judge = (await chatModel({ model: evalModel, maxTokens: 250, temperature: 0 })
      .withStructuredOutput(judgeSchema, { name: "judge", includeRaw: true, method: "jsonSchema" })
      .invoke([new SystemMessage("You are a strict evaluator (LLM-as-judge)."), new HumanMessage(`Question: ${q.q}\n\nContext:\n${context}\n\nAnswer:\n${answer}`)])) as { parsed: z.infer<typeof judgeSchema>; raw: { usage_metadata?: { input_tokens: number; output_tokens: number } } };
    const u2 = judge.raw.usage_metadata;
    cost += costOf(evalModel, u2?.input_tokens ?? 0, u2?.output_tokens ?? 0);
    rows.push({ question: q.q, answer, ...judge.parsed });
  }
  return {
    faithful: Math.round((rows.reduce((s, r) => s + r.faithful, 0) / rows.length) * 10) / 10,
    relevant: Math.round((rows.reduce((s, r) => s + r.relevant, 0) / rows.length) * 10) / 10,
    answerModel: mainModel,
    judgeModel: evalModel,
    cost,
    rows,
  };
}
