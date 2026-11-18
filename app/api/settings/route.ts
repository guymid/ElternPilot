import { connection } from "next/server";
import { MODELS } from "@/lib/config";
import { modelCatalog, type Catalog } from "@/lib/models";
import { defaultSettings, readSettings, resetSettings, saveSettings, settingsSchema, type AdminSettings } from "@/lib/settings";
import { currentUserName, isAdmin } from "@/lib/store/session";

// Admin → Settings. The settings are app-wide (one file, not per user), so changing them needs the admin
// password (the ep_admin cookie set by /api/admin). Reading them is open to every logged-in user.

const ADMIN_ONLY = "Admin access is required. Open “Admin area” in the user menu and enter the admin password.";

async function payload() {
  const [info, catalog] = await Promise.all([readSettings(), modelCatalog()]);
  return {
    ...info,
    defaults: defaultSettings(),
    catalog,
    // models that are not configurable here (environment variables only)
    fixed: { vision: MODELS.vision, helper: MODELS.cheap, guard: MODELS.guard, embedding: MODELS.embedding },
  };
}

export async function GET() {
  await connection();
  return Response.json(await payload());
}

const MODEL_FIELDS: { key: "mainModel" | "fastModel" | "strongModel" | "evalModel"; label: string; need: "tools" | "structured" }[] = [
  { key: "mainModel", label: "Main model", need: "tools" },
  { key: "fastModel", label: "Fast model", need: "tools" },
  { key: "strongModel", label: "Strong model", need: "tools" },
  { key: "evalModel", label: "Evaluation model", need: "structured" },
];

/** A newly chosen model must be on the list in lib/models.ts (or be the default) and able to do its job. Unchanged models are not re-checked. */
function checkModels(next: AdminSettings, current: AdminSettings, defaults: AdminSettings, catalog: Catalog): string | null {
  for (const f of MODEL_FIELDS) {
    if (next[f.key] === current[f.key] || next[f.key] === defaults[f.key]) continue;
    const m = catalog.models.find((x) => x.id === next[f.key]);
    if (!m?.listed) return `${f.label}: “${next[f.key]}” is not on the list of selectable models.`;
    if (f.need === "tools" && !m.tools) return `${f.label}: ${m.label} cannot call tools, which the chat agent needs.`;
    if (f.need === "structured" && !m.structured) return `${f.label}: ${m.label} has no structured (JSON schema) output, which the judge needs.`;
  }
  return null;
}

/** Save: body = the complete settings object. */
export async function PUT(req: Request) {
  const user = await currentUserName();
  if (!user) return Response.json({ error: "Please log in first." }, { status: 401 });
  if (!(await isAdmin())) return Response.json({ error: ADMIN_ONLY }, { status: 403 });
  const parsed = settingsSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    const i = parsed.error.issues[0];
    return Response.json({ error: `Invalid setting ${i?.path.join(".") ?? ""}: ${i?.message ?? "bad request"}` }, { status: 400 });
  }
  const next = parsed.data;
  const [{ settings: current }, catalog] = await Promise.all([readSettings(), modelCatalog()]);
  const problem = checkModels(next, current, defaultSettings(), catalog);
  if (problem) return Response.json({ error: problem }, { status: 400 });
  const prices: Record<string, [number, number]> = {};
  for (const f of MODEL_FIELDS) {
    const m = catalog.models.find((x) => x.id === next[f.key]);
    if (m) prices[m.id] = [m.inPrice, m.outPrice];
  }
  await saveSettings(next, { by: user, prices });
  return Response.json(await payload());
}

/** Reset to the defaults. */
export async function DELETE() {
  if (!(await currentUserName())) return Response.json({ error: "Please log in first." }, { status: 401 });
  if (!(await isAdmin())) return Response.json({ error: ADMIN_ONLY }, { status: 403 });
  await resetSettings();
  return Response.json(await payload());
}
