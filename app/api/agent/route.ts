import { runAgent } from "@/lib/agent/run";

// Streams agent trace events as NDJSON so the UI can show the agent "thinking" live.
export async function POST(req: Request) {
  const body = (await req.json()) as { message?: string; currentStep?: string; allowWeb?: boolean };
  const message = (body.message ?? "").trim().slice(0, 4000);
  if (!message) return Response.json({ error: "empty message" }, { status: 400 });
  const enc = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      try {
        await runAgent({ message, currentStep: body.currentStep, allowWeb: body.allowWeb }, (e) => controller.enqueue(enc.encode(JSON.stringify(e) + "\n")));
      } catch (e) {
        controller.enqueue(enc.encode(JSON.stringify({ type: "error", message: (e as Error).message }) + "\n"));
      }
      controller.close();
    },
  });
  return new Response(stream, { headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store" } });
}
