import { connection } from "next/server";
import { scanText } from "@/lib/security/injection";
import { readQuarantine } from "@/lib/rag/ingest";

// POST { text, llm? } – the Security tab's playground: run the injection scanner on any text.
export async function POST(req: Request) {
  const body = (await req.json()) as { text?: string; llm?: boolean };
  const text = String(body.text ?? "").slice(0, 20000);
  if (!text.trim()) return Response.json({ error: "empty text" }, { status: 400 });
  return Response.json(await scanText(text, "playground", { llm: body.llm !== false }));
}

// GET – web pages the agent tried to add but were quarantined.
export async function GET() {
  await connection();
  return Response.json({ quarantine: await readQuarantine() });
}
