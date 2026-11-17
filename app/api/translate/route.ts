import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { chatModel, costOf } from "@/lib/llm";
import { MODELS } from "@/lib/config";
import { translateChunks } from "@/lib/rag/translate";

/**
 * { ids: string[] } → cached English translations of public knowledge-base chunks (preferred).
 * { text: string }  → one-off translation of arbitrary German text.
 */
export async function POST(req: Request) {
  const body = (await req.json()) as { ids?: string[]; text?: string };
  if (Array.isArray(body.ids)) {
    try {
      return Response.json(await translateChunks(body.ids.map(String)));
    } catch (e) {
      return Response.json({ error: (e as Error).message, translations: {} }, { status: 502 });
    }
  }
  const r = await chatModel({ model: MODELS.cheap, maxTokens: 900, temperature: 0 }).invoke([
    new SystemMessage("Translate the German text into clear English. Keep legal terms in German in brackets the first time. Output only the translation."),
    new HumanMessage(String(body.text ?? "").slice(0, 4000)),
  ]);
  const u = r.usage_metadata;
  return Response.json({ text: String(r.content), cost: costOf(MODELS.cheap, u?.input_tokens ?? 0, u?.output_tokens ?? 0) });
}
