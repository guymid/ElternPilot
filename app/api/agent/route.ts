import { runAgent } from "@/lib/agent/run";
import { currentUserName, GUEST, runAsUser } from "@/lib/store/session";

// Streams agent trace events as NDJSON so the UI can show the agent "thinking" live.
export async function POST(req: Request) {
  const body = (await req.json()) as { message?: string; currentStep?: string; allowWeb?: boolean; route?: string };
  const message = (body.message ?? "").trim().slice(0, 4000);
  if (!message) return Response.json({ error: "empty message" }, { status: 400 });
  const user = (await currentUserName()) ?? GUEST; // fixed now – the stream keeps running after the handler returns
  const enc = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      try {
        await runAsUser(user, () => runAgent({ message, currentStep: body.currentStep, allowWeb: body.allowWeb, route: body.route }, (e) => controller.enqueue(enc.encode(JSON.stringify(e) + "\n"))));
      } catch (e) {
        controller.enqueue(enc.encode(JSON.stringify({ type: "error", message: (e as Error).message }) + "\n"));
      }
      controller.close();
    },
  });
  return new Response(stream, { headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store" } });
}
