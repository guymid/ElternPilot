import { evalAnswers, evalRetrieval } from "@/lib/agent/evaluate";

export async function POST(req: Request) {
  const { mode, k, bilingual } = (await req.json()) as { mode: "retrieval" | "answers"; k?: number; bilingual?: boolean };
  if (mode === "answers") return Response.json(await evalAnswers(4));
  return Response.json(await evalRetrieval(k ?? 5, bilingual ?? true));
}
