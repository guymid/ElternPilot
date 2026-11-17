import { connection } from "next/server";
import { forget, listMemory, remember } from "@/lib/store/user";

export async function GET() {
  await connection();
  return Response.json({ facts: await listMemory() });
}

export async function POST(req: Request) {
  const { text } = (await req.json()) as { text: string };
  if (!text?.trim()) return Response.json({ error: "empty" }, { status: 400 });
  await remember(text.trim().slice(0, 1000), "manual");
  return Response.json({ facts: await listMemory() });
}

export async function DELETE(req: Request) {
  const id = new URL(req.url).searchParams.get("id");
  if (id) await forget(id);
  return Response.json({ facts: await listMemory() });
}
