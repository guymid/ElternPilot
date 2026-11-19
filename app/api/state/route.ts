import { connection } from "next/server";
import { readState, resetAll, setAnswers, updateState } from "@/lib/store/user";
import type { FieldOrigin } from "@/lib/form/autofill";
import { SAMPLE_ANSWERS } from "@/lib/form/sample";

export async function GET() {
  await connection();
  return Response.json(await readState());
}

/** Patch answers (with optional provenance) and/or the current step. */
export async function PUT(req: Request) {
  const body = (await req.json()) as { answers?: Record<string, unknown>; meta?: Record<string, FieldOrigin | null>; currentStep?: string };
  if (body.answers) await setAnswers(body.answers, body.meta);
  const step = body.currentStep;
  if (step !== undefined)
    await updateState((s) => {
      s.currentStep = step;
      if (step && !s.visitedSteps?.includes(step)) s.visitedSteps = [...(s.visitedSteps ?? []), step];
    });
  return Response.json(await readState());
}

/** action: "reset" (delete ALL of this user's data) | "demo" (same, then load the fictional demo family) | "clearChat" */
export async function POST(req: Request) {
  const { action } = (await req.json()) as { action: string };
  if (action === "reset") await resetAll();
  else if (action === "demo") await resetAll(SAMPLE_ANSWERS);
  else if (action === "clearChat") await updateState((s) => void (s.chat = []));
  else return Response.json({ error: "unknown action" }, { status: 400 });
  return Response.json(await readState());
}
