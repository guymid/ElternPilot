// Upload every document listed in <dir>/manifest.json to a running ElternPilot server and compare the
// AI classification with the expected document type and parent.
// Usage: npx tsx scripts/test-exampledocs.ts [dir=exampledocs] [baseUrl=http://localhost:3000]
// Note: uploads are added to your local data (.data/) like normal uploads, and each one costs a fraction of a cent.
import { readFile } from "fs/promises";
import path from "path";

const dir = process.argv[2] ?? "exampledocs";
const base = process.argv[3] ?? "http://localhost:3000";
const MIME: Record<string, string> = { pdf: "application/pdf", png: "image/png", jpg: "image/jpeg", txt: "text/plain" };

type Entry = { file: string; docType: string; parent: string; format: string };

async function main() {
  const manifest = JSON.parse(await readFile(path.join(dir, "manifest.json"), "utf8")) as { files: Entry[] };
  let ok = 0;
  let cost = 0;
  for (const e of manifest.files) {
    const bytes = await readFile(path.join(dir, e.file));
    const form = new FormData();
    form.append("file", new File([bytes], path.basename(e.file), { type: MIME[e.format] }));
    const t0 = Date.now();
    const r = (await fetch(`${base}/api/upload`, { method: "POST", body: form }).then((x) => x.json())) as {
      error?: string;
      cost?: number;
      upload: { docType?: string; parent?: string };
      extraction?: { docType: string; parent: string; fields: { key: string; value: string }[]; warnings: string[] };
    };
    cost += r.cost ?? 0;
    const ex = r.extraction;
    const typeOk = ex && ex.docType === e.docType;
    const parentOk = ex && (e.parent === "unknown" || e.parent === "shared" || ex.parent === e.parent);
    if (typeOk && parentOk && !r.error) ok++;
    console.log(
      `${typeOk && parentOk ? "PASS" : "FAIL"}  ${e.file}\n      expected ${e.docType}/${e.parent} · got ${ex ? `${ex.docType}/${ex.parent}` : "-"} · ${ex?.fields.length ?? 0} fields · ${((Date.now() - t0) / 1000).toFixed(1)} s${r.error ? ` · ERROR ${r.error}` : ""}` +
        (ex?.fields.length ? `\n      ${ex.fields.map((f) => `${f.key}=${f.value}`).join(" | ")}` : ""),
    );
  }
  console.log(`\n${ok}/${manifest.files.length} classified as expected · total cost $${cost.toFixed(4)}`);
}

main();
