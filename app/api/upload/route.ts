import { promises as fs } from "fs";
import path from "path";
import { extractDocument } from "@/lib/agent/extract";
import { addProposals, appendTrace, newId, readState, remember, updateState, UPLOAD_DIR, type Upload } from "@/lib/store/user";
import type { ParentKey } from "@/lib/form/types";
import { forgetUpload } from "@/lib/form/autofill";
import { assignUploadParent, extractionProposals } from "@/lib/form/upload-parent";
import { heuristicScan, scanText } from "@/lib/security/injection";
import { pseudonymizerFor } from "@/lib/privacy/pii";

const MAX = 10 * 1024 * 1024;

export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get("file");
  const parentHint = String(form.get("parent") ?? "");
  const docTypeHint = String(form.get("docType") ?? "");
  if (!(file instanceof File)) return Response.json({ error: "no file" }, { status: 400 });
  if (file.size > MAX) return Response.json({ error: "file too large (max 10 MB)" }, { status: 400 });
  const bytes = new Uint8Array(await file.arrayBuffer());
  const id = newId("up");
  const ext = path.extname(file.name).toLowerCase().replace(/[^.a-z0-9]/g, "") || ".bin";
  await fs.mkdir(await UPLOAD_DIR(), { recursive: true });
  const storedAs = `${id}${ext}`;
  await fs.writeFile(path.join(await UPLOAD_DIR(), storedAs), bytes);
  const mime = file.type || (ext === ".pdf" ? "application/pdf" : "application/octet-stream");
  const upload: Upload = { id, filename: file.name, storedAs, mime, size: file.size, createdAt: new Date().toISOString(), parent: parentHint === "A" || parentHint === "B" ? parentHint : undefined, docType: docTypeHint || undefined };

  const runId = newId("extract");
  const t0 = Date.now();
  let result: Awaited<ReturnType<typeof extractDocument>> | null = null;
  let error: string | undefined;
  let stored = false;
  let securityCost = 0;
  let securityEvent: Record<string, unknown> | undefined;
  try {
    const state = await readState();
    result = await extractDocument({ filename: file.name, mime, bytes, answers: state.answers, parentHint });
    const ex = result.extraction;
    if (!upload.docType && ex.docType !== "other") upload.docType = ex.docType;
    if (!upload.parent && (ex.parent === "A" || ex.parent === "B")) upload.parent = ex.parent as ParentKey;
    upload.summary = ex.summary;
    if (ex.personName?.trim()) upload.personName = ex.personName.trim();
    upload.extracted = { fields: ex.fields, warnings: ex.warnings };
    // Prompt-injection check: two independent signals (extractor report + heuristics), confirmed by the classifier.
    const quotes = ex.aiDirectedInstructions ?? [];
    const h = heuristicScan(result.textPreview);
    if (quotes.length || h.risk !== "none") {
      // the classifier is an external LLM: personal data goes out as placeholders (lib/privacy/pii.ts)
      const pii = pseudonymizerFor(state.answers);
      const sample = quotes.length ? `${quotes.join("\n")}\n---\n${result.textPreview.slice(0, 6000)}` : result.textPreview;
      const scan = pii.restoreDeep(await scanText(pii.pseudonymize(sample), `upload:${id}`, { llm: true }));
      securityCost = scan.cost;
      const blocked = scan.blocked || (quotes.length > 0 && scan.classifier?.verdict !== "safe");
      upload.security = {
        blocked,
        reasons: [...scan.heuristics.map((m) => m.label), ...(scan.classifier ? [`Classifier: ${scan.classifier.verdict} – ${scan.classifier.reason}`] : [])],
        quotes: [...new Set([...quotes, ...(scan.classifier?.evidence ? [scan.classifier.evidence] : [])])].slice(0, 5),
      };
      securityEvent = { stage: "upload", action: blocked ? "document quarantined: no proposals, no memory" : "checked – not blocked", file: file.name, extractorQuotes: quotes, scan };
      if (blocked) {
        upload.extracted = { fields: ex.fields, warnings: ["Contains instructions aimed at an AI – its values were NOT used. Check this document carefully.", ...ex.warnings] };
        upload.summary = `QUARANTINED (contains instructions aimed at an AI). ${ex.summary}`;
      }
    }
    // the upload must be in the state before its proposals, so auto-fill can name the source document
    await updateState((s) => void s.uploads.push(upload));
    stored = true;
    // Quarantine: a hijacked extraction could propose e.g. an attacker's IBAN, and a poisoned summary in memory
    // would reach every later chat answer – so a blocked document creates neither.
    if (!upload.security?.blocked) {
      // values about an unknown parent ("P." keys) wait on the upload until the parent is known (lib/form/upload-parent.ts)
      await addProposals(extractionProposals(upload, upload.parent));
      await remember(`Uploaded document “${file.name}”: ${ex.summary}`, `upload:${id}`, upload.parent);
    }
  } catch (e) {
    error = (e as Error).message;
  }
  if (stored) await updateState((s) => void s.uploads.forEach((u) => u.id === id && Object.assign(u, upload)));
  else await updateState((s) => void s.uploads.push(upload));
  await appendTrace([
    { runId, t: 0, type: "run_start", message: `Document upload: ${file.name}`, model: result?.model ?? "-", step: "documents" },
    { runId, t: Date.now() - t0, type: result ? "extraction" : "error", ...(result ? { model: result.model, inputTokens: result.usage?.input_tokens, outputTokens: result.usage?.output_tokens, cost: result.cost, extraction: result.extraction, privacy: result.privacy } : { message: error }) },
    ...(securityEvent ? [{ runId, t: Date.now() - t0, type: "security", ...securityEvent }] : []),
    { runId, t: Date.now() - t0, type: "final", text: result ? (upload.summary ?? result.extraction.summary) : `Extraction failed: ${error}`, cost: (result?.cost ?? 0) + securityCost, ms: Date.now() - t0 },
  ]);
  return Response.json({ upload, extraction: result?.extraction, cost: (result?.cost ?? 0) + securityCost, error, state: await readState() });
}

export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("id");
  const s = await readState();
  const u = s.uploads.find((x) => x.id === id);
  if (!u) return new Response("not found", { status: 404 });
  const bytes = await fs.readFile(path.join(await UPLOAD_DIR(), u.storedAs));
  return new Response(new Uint8Array(bytes), { headers: { "Content-Type": u.mime, "Content-Disposition": `inline; filename="${encodeURIComponent(u.filename)}"` } });
}

export async function PATCH(req: Request) {
  const { id, docType, parent } = (await req.json()) as { id: string; docType?: string; parent?: string };
  return Response.json(
    await updateState((s) => {
      if (docType !== undefined) s.uploads.forEach((u) => u.id === id && (u.docType = docType || undefined));
      if (parent === "A" || parent === "B") assignUploadParent(s, id, parent); // "Whose document is this?"
    }),
  );
}

export async function DELETE(req: Request) {
  const id = new URL(req.url).searchParams.get("id");
  await updateState(async (s) => {
    const u = s.uploads.find((x) => x.id === id);
    if (u) await fs.rm(path.join(await UPLOAD_DIR(), u.storedAs), { force: true });
    s.uploads = s.uploads.filter((x) => x.id !== id);
    if (id) forgetUpload(s, id); // values that came only from this document are removed again
  });
  return Response.json(await readState());
}
