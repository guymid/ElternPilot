// Admin settings (Admin → ⚙️ Settings tab): which models the app uses and how the chat agent generates.
// ONE file for the whole app – .data/settings.json – not per user: a change affects everyone on this server
// and applies from the next message. Changing it needs the admin password (lib/store/session.ts).
// Saved settings win over the ELTERNPILOT_*_MODEL environment variables, which only set the defaults.
import { promises as fs } from "fs";
import path from "path";
import { z } from "zod";
import { DEFAULT_TEMPERATURE, LIMITS, MODELS, PATHS } from "./config";
import { registerPrices } from "./llm";

// an OpenRouter id; "~vendor/…-latest" is OpenRouter's alias for the newest version of a model family
const modelId = z.string().trim().min(3).max(120).regex(/^~?[\w.-]+\/[\w.:-]+$/, "must look like vendor/model");

export const settingsSchema = z.object({
  /** chat agent (the "standard" route), AI review, and the answers of the offline answer eval */
  mainModel: modelId,
  /** "fast" route: navigation, definitions, small talk */
  fastModel: modelId,
  /** "strong" route: multi-step planning */
  strongModel: modelId,
  /** LLM-as-judge: the ⚖️ check under chat answers and the judge of the offline answer eval */
  evalModel: modelId,
  /** false → every chat question goes to the main model (a manual choice in the chat panel still works) */
  autoRouting: z.boolean(),
  /** chat agent only; kept to 0–1 because that range is accepted by every vendor */
  temperature: z.number().min(0).max(1),
  /** visible answer tokens per LLM call of the chat agent (hidden reasoning tokens are allowed on top) */
  maxOutputTokens: z.number().int().min(200).max(4000),
  /** how often the chat agent may call tools before it must answer */
  maxToolRounds: z.number().int().min(1).max(12),
  /** false → chat answers are not checked by the evaluation model (saves one LLM call per factual answer) */
  judgeAnswers: z.boolean(),
});

export type AdminSettings = z.infer<typeof settingsSchema>;

export function defaultSettings(): AdminSettings {
  return {
    mainModel: MODELS.agent,
    fastModel: MODELS.fast,
    strongModel: MODELS.strong,
    evalModel: MODELS.judge,
    autoRouting: true,
    temperature: DEFAULT_TEMPERATURE,
    maxOutputTokens: LIMITS.maxOutputTokens,
    maxToolRounds: LIMITS.maxToolRounds,
    judgeAnswers: true,
  };
}

const FILE = () => path.join(PATHS.dataDir, "settings.json");

export interface SettingsInfo {
  settings: AdminSettings;
  /** false = nothing saved (or the file is unreadable): the defaults are in use */
  saved: boolean;
  updatedAt?: string;
  updatedBy?: string;
}

export async function readSettings(): Promise<SettingsInfo> {
  let raw: Record<string, unknown>;
  try {
    raw = JSON.parse(await fs.readFile(FILE(), "utf8"));
  } catch {
    return { settings: defaultSettings(), saved: false };
  }
  // a setting added in a later version is missing in an older file → it takes its default
  const parsed = settingsSchema.safeParse({ ...defaultSettings(), ...(raw.settings as object) });
  if (!parsed.success) return { settings: defaultSettings(), saved: false };
  if (raw.prices && typeof raw.prices === "object") registerPrices(raw.prices as Record<string, [number, number]>);
  return { settings: parsed.data, saved: true, updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : undefined, updatedBy: typeof raw.updatedBy === "string" ? raw.updatedBy : undefined };
}

/**
 * Evaluation runs only (scripts/export-eval.ts --main-model …): ELTERNPILOT_SETTINGS_OVERRIDE holds a JSON object of
 * settings that win over the saved ones for THIS process, so models can be compared without touching
 * .data/settings.json (which would change the app for everyone). The server never sets it.
 */
function evalOverride(): Partial<AdminSettings> {
  const raw = process.env.ELTERNPILOT_SETTINGS_OVERRIDE;
  if (!raw) return {};
  const parsed = settingsSchema.partial().safeParse(JSON.parse(raw));
  if (!parsed.success) throw new Error(`ELTERNPILOT_SETTINGS_OVERRIDE is invalid: ${parsed.error.issues.map((i) => i.message).join("; ")}`);
  return parsed.data;
}

/** The settings in force right now. Read from disk on every call (a tiny file), so a change applies immediately. */
export async function getSettings(): Promise<AdminSettings> {
  return { ...(await readSettings()).settings, ...evalOverride() };
}

/** `prices` = USD per 1M input/output tokens of the chosen models, kept so costs stay right after a restart. */
export async function saveSettings(settings: AdminSettings, meta: { by: string; prices: Record<string, [number, number]> }): Promise<void> {
  registerPrices(meta.prices);
  await fs.mkdir(PATHS.dataDir, { recursive: true });
  const tmp = FILE() + ".tmp";
  await fs.writeFile(tmp, JSON.stringify({ settings, prices: meta.prices, updatedAt: new Date().toISOString(), updatedBy: meta.by }, null, 1));
  await fs.rename(tmp, FILE());
}

/** Back to the defaults (config.ts / environment variables). */
export async function resetSettings(): Promise<void> {
  await fs.rm(FILE(), { force: true });
}
