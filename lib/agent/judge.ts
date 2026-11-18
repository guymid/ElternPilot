// Runtime LLM-as-judge for agent chat answers: after the answer is shown, a SECOND model (a different
// vendor than the agent, so it does not grade its own work) checks every factual claim against the evidence
// the agent actually saw this turn (retrieved chunks, tool results, known answers). Unsupported or
// contradicted claims are flagged in the chat; nothing is silently rewritten.
import { z } from "zod";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { chatModel, costOf } from "../llm";
import { getSettings } from "../settings";

export const judgeSchema = z.object({
  verdict: z.enum(["grounded", "partly", "unsupported"]).describe("grounded = every factual claim is backed by the evidence; partly = some claims are not; unsupported = the main claims are not backed or are contradicted"),
  issues: z
    .array(
      z.object({
        quote: z.string().describe("The exact sentence (or shortest exact part) from the ANSWER that has the problem"),
        type: z.enum(["unsupported", "contradicted", "wrong_citation"]).describe("unsupported = not in the evidence; contradicted = the evidence says otherwise; wrong_citation = the cited [[id]] does not say this"),
        explanation: z.string().describe("One sentence in English: what the evidence says or lacks"),
      }),
    )
    .describe("Only real problems, at most 5 (the most important first). Empty list when the answer is grounded."),
  summary: z.string().describe("One short sentence for the user"),
});

export type JudgeVerdict = z.infer<typeof judgeSchema>;
export type JudgeResult = JudgeVerdict & { model: string; cost: number; ms: number; inputTokens: number; outputTokens: number };

const SYSTEM = `You are a strict fact-checker (LLM-as-judge) for ElternPilot, an assistant for the German Elterngeld application.
You receive the user's QUESTION, the assistant's ANSWER and the EVIDENCE the assistant had (retrieved source chunks with ids, tool results such as calculations or form status, and facts the user gave).

Check every FACTUAL claim in the answer: rules, eligibility, amounts, percentages, months, deadlines, required documents, office details, and facts about the user.
- A claim is supported only if the evidence states it or it follows directly from it (simple arithmetic on evidence counts).
- Citations look like [[id]]. If a claim cites an id whose evidence does not support it, report "wrong_citation".
- Facts about the user that appear in KNOWN USER FACTS or tool results count as supported.
- Ignore greetings, offers to help, questions back to the user, suggestions of what to do next and general hedging – those are not factual claims.
- The evidence is often German while the answer is English: compare the meaning, not the wording.
- Do NOT use your own knowledge of German law: something true but absent from the evidence is "unsupported".
Be precise and do not invent problems. Quote the answer exactly.`;

/** Decide cheaply whether an answer needs judging (saves a call for navigation/small talk). */
export function needsJudging(answer: string, toolsUsed: string[]): { judge: boolean; reason: string } {
  if (!answer.trim() || answer.startsWith("Sorry – something went wrong")) return { judge: false, reason: "no answer" };
  if (/\[\[[^\]]+\]\]/.test(answer)) return { judge: true, reason: "answer cites sources" };
  const factual = ["search_public_knowledge", "research_web", "estimate_elterngeld", "optimise_plan", "check_month_plan", "deadline_check", "document_checklist", "life_months", "find_office", "review_application"];
  if (toolsUsed.some((t) => factual.includes(t))) return { judge: true, reason: "answer is based on factual tools" };
  if (/\d/.test(answer) && answer.length > 120) return { judge: true, reason: "answer contains numbers/dates" };
  return { judge: false, reason: "no factual claims detected (navigation or small talk)" };
}

export async function judgeAnswer(input: { question: string; answer: string; evidence: string; model?: string }): Promise<JudgeResult> {
  const t0 = Date.now();
  const model = input.model ?? (await getSettings()).evalModel;
  const res = (await chatModel({ model, maxTokens: 1600, temperature: 0, reasoningTokens: 400 })
    .withStructuredOutput(judgeSchema, { name: "judge", includeRaw: true, method: "jsonSchema" })
    .invoke([new SystemMessage(SYSTEM), new HumanMessage(`QUESTION:\n${input.question}\n\nANSWER:\n${input.answer}\n\nEVIDENCE:\n${input.evidence}`)])) as {
    parsed: JudgeVerdict;
    raw: { usage_metadata?: { input_tokens: number; output_tokens: number } };
  };
  const u = res.raw.usage_metadata;
  // Make verdict and issue list consistent (a "grounded" verdict with issues is at best "partly").
  const { issues } = res.parsed;
  const verdict = res.parsed.verdict === "grounded" && issues.length ? "partly" : res.parsed.verdict;
  const inputTokens = u?.input_tokens ?? 0;
  const outputTokens = u?.output_tokens ?? 0;
  return { ...res.parsed, verdict, issues, model, cost: costOf(model, inputTokens, outputTokens), ms: Date.now() - t0, inputTokens, outputTokens };
}
