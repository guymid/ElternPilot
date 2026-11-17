// npx tsx scripts/test-fill.ts <outDir> — fills both sample applications and prints rule checks.
import { promises as fs } from "fs";
import path from "path";
import { fillApplication } from "../lib/pdf/fill";
import { SAMPLE_ANSWERS } from "../lib/form/sample";
import { validatePlan, deadline, lifeMonths } from "../lib/form/planner";
import { estimatePlan, optimise } from "../lib/form/estimate";
import { consistencyChecks, checklist } from "../lib/form/checks";
import { progress } from "../lib/form/engine";

async function main() {
  const outDir = process.argv[2] ?? ".";
  for (const p of ["A", "B"] as const) {
    const r = await fillApplication(SAMPLE_ANSWERS, p);
    await fs.writeFile(path.join(outDir, `sample-${p}.pdf`), r.bytes);
    console.log(p, "pages", r.pages.join(","), "filled", r.filled, "manual:", r.manual.length);
  }
  console.log("plan issues", validatePlan(SAMPLE_ANSWERS).map((i) => `${i.level}:${i.code}`));
  console.log("estimate", JSON.stringify(estimatePlan(SAMPLE_ANSWERS).perParent), estimatePlan(SAMPLE_ANSWERS).total);
  console.log("optimise", optimise(SAMPLE_ANSWERS).map((o) => `${o.name}: ${o.total} valid=${o.valid} ${o.issues.join("|")}`));
  console.log("deadline", deadline(SAMPLE_ANSWERS, new Date("2026-11-16")));
  console.log("lm", lifeMonths("2026-01-31", 4));
  console.log("checks", consistencyChecks(SAMPLE_ANSWERS).map((f) => `${f.level}: ${f.message}`));
  console.log("checklist", checklist(SAMPLE_ANSWERS).map((c) => c.id));
  console.log("progress", progress(SAMPLE_ANSWERS));
}
main();
