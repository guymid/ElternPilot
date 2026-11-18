"use client";
// Admin → Under the hood → Settings: choose the models and how the chat agent generates. Saved app-wide in .data/settings.json
// (lib/settings.ts); the models on offer are the fixed list in lib/models.ts.
import { useEffect, useState } from "react";
import type { AdminSettings, SettingsInfo } from "@/lib/settings";
import type { Catalog, ModelInfo } from "@/lib/models";
import { Button, Card, Explainer, Icon, type IconName } from "./ui";

/** Sent on window after the settings were saved, so the chat can show the new model names. */
export const SETTINGS_SAVED_EVENT = "ep-settings-saved";

type Payload = SettingsInfo & { defaults: AdminSettings; catalog: Catalog; fixed: { vision: string; helper: string; guard: string; embedding: string } };

const RANGE = { maxOutputTokens: [200, 4000], maxToolRounds: [1, 12] } as const;

const price = (x: number) => (x === 0 ? "free" : `$${Number(x.toFixed(4))}`);
const ctx = (n: number) => (n >= 1e6 ? `${Number((n / 1e6).toFixed(1))}M` : n >= 1000 ? `${Math.round(n / 1000)}k` : String(n));
const vendorOf = (id: string) => id.replace(/^~/, "").split("/")[0];
const inRange = (v: number, [min, max]: readonly [number, number]) => Number.isInteger(v) && v >= min && v <= max;

export function Settings({ onDirtyChange }: { onDirtyChange?: (dirty: boolean) => void }) {
  const [data, setData] = useState<Payload | null>(null);
  const [draft, setDraft] = useState<AdminSettings | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [savedAt, setSavedAt] = useState(0); // when the last save/reset succeeded: shows the green confirmation briefly
  const [fadedAt, setFadedAt] = useState(0);
  const dirty = !!data && !!draft && JSON.stringify(draft) !== JSON.stringify(data.settings);

  // tell the app about unsaved changes (it asks before leaving the page), and warn on reload / closing the tab
  useEffect(() => {
    onDirtyChange?.(dirty);
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty, onDirtyChange]);
  useEffect(() => () => onDirtyChange?.(false), [onDirtyChange]);
  useEffect(() => {
    if (!savedAt) return;
    const t = setTimeout(() => setFadedAt(savedAt), 3000);
    return () => clearTimeout(t);
  }, [savedAt]);
  const justSaved = savedAt > 0 && fadedAt !== savedAt;

  const apply = (d: Payload) => {
    setData(d);
    setDraft(d.settings);
  };
  useEffect(() => {
    fetch("/api/settings", { cache: "no-store" })
      .then((r) => r.json())
      .then(apply)
      .catch((e) => setMsg({ ok: false, text: `Could not load the settings: ${(e as Error).message}` }));
  }, []);

  if (!data || !draft) return <Card className="text-sm text-subtle">{msg ? <span className="text-danger">{msg.text}</span> : "Loading settings…"}</Card>;

  const { catalog, defaults } = data;
  const set = (patch: Partial<AdminSettings>) => {
    setDraft({ ...draft, ...patch });
    setMsg(null);
  };
  const isDefault = JSON.stringify(draft) === JSON.stringify(defaults);
  const valid = inRange(draft.maxOutputTokens, RANGE.maxOutputTokens) && inRange(draft.maxToolRounds, RANGE.maxToolRounds);
  const info = (id: string) => catalog.models.find((m) => m.id === id);

  const send = async (method: "PUT" | "DELETE", done: string) => {
    setBusy(true);
    setMsg(null);
    try {
      const r = await fetch("/api/settings", { method, headers: { "Content-Type": "application/json" }, body: method === "PUT" ? JSON.stringify(draft) : undefined });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error ?? "Request failed");
      apply(d);
      setMsg({ ok: true, text: done });
      setSavedAt(Date.now());
      window.dispatchEvent(new Event(SETTINGS_SAVED_EVENT));
    } catch (e) {
      setMsg({ ok: false, text: (e as Error).message });
    }
    setBusy(false);
  };

  // chat models that take no temperature (OpenRouter drops the parameter for them)
  const chatModels: [string, string][] = [["main", draft.mainModel], ["fast", draft.fastModel], ["strong", draft.strongModel]];
  const noTemp = chatModels.filter(([, id]) => info(id)?.temperature === false);
  const sameVendor = vendorOf(draft.evalModel) === vendorOf(draft.mainModel);

  return (
    <div className="space-y-4">
      <Card className="space-y-2">
        <p className="text-sm text-muted">Choose which LLM answers in the chat, which model evaluates the answers, and how the agent generates. Changes apply from the next message – no restart needed.</p>
        <p className="flex items-start gap-2 rounded-lg bg-warning-soft p-2.5 text-sm leading-relaxed text-foreground">
          <Icon name="alert" className="mt-0.5 text-warning" />
          <span>
            <b>These settings are app-wide.</b> They apply to every user on this server, not only to you.
          </span>
        </p>
        {!catalog.live && (
          <p className="rounded-lg bg-danger-soft p-2.5 text-sm leading-relaxed text-danger">
            OpenRouter&apos;s model list could not be loaded ({catalog.error}). The prices and capabilities shown below are saved values and may be out of date.
          </p>
        )}
      </Card>

      <Card className="space-y-4">
        <div>
          <SectionTitle icon="bot">Chat agent</SectionTitle>
          <p className="text-xs text-subtle">The main model answers normal chat questions (the “standard” route) and writes the AI review. It must support tool calling.</p>
        </div>
        <ModelSelect label="Main model" need="tools" value={draft.mainModel} def={defaults.mainModel} catalog={catalog} onChange={(v) => set({ mainModel: v })} />

        <div>
          <label className="flex items-baseline justify-between text-sm font-medium" htmlFor="set-temp">
            <span>Temperature</span>
            <span className="font-mono text-sm">{draft.temperature.toFixed(2)}</span>
          </label>
          <input id="set-temp" type="range" min={0} max={1} step={0.05} value={draft.temperature} onChange={(e) => set({ temperature: Number(e.target.value) })} className="mt-1 w-full accent-primary" />
          <div className="flex justify-between text-xs text-subtle">
            <span>0 · most predictable</span>
            <span>1 · most varied</span>
          </div>
          <p className="mt-1 text-xs text-subtle">
            Applies to chat answers on all three routes. The judge, evaluations, document extraction and the AI review always run at 0 so their results are repeatable.
            {draft.temperature !== defaults.temperature && <> Default: {defaults.temperature}.</>}
          </p>
          {noTemp.length > 0 && (
            <p className="mt-1.5 rounded-lg bg-warning-soft p-2 text-xs text-foreground">
              No effect on {noTemp.map(([role, id]) => `${id} (${role})`).join(", ")}: {noTemp.length > 1 ? "these models take" : "this model takes"} no temperature and OpenRouter drops the setting. Pick a model marked “temperature ✓” to use it.
            </p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <NumberField label="Max answer length (tokens)" hint="Visible output per model call. Longer answers cost more and take longer." value={draft.maxOutputTokens} range={RANGE.maxOutputTokens} step={100} def={defaults.maxOutputTokens} onChange={(v) => set({ maxOutputTokens: v })} />
          <NumberField label="Max tool rounds" hint="How often the agent may call tools before it must answer. Each round is one more model call." value={draft.maxToolRounds} range={RANGE.maxToolRounds} step={1} def={defaults.maxToolRounds} onChange={(v) => set({ maxToolRounds: v })} />
        </div>
      </Card>

      <Card className="space-y-4">
        <div>
          <SectionTitle icon="flag">Model routing</SectionTitle>
          <p className="text-xs text-subtle">A semantic router sends simple questions to the fast model and multi-step planning to the strong model; everything else goes to the main model.</p>
        </div>
        <Check checked={draft.autoRouting} onChange={(v) => set({ autoRouting: v })} label="Route questions automatically" hint="Off: every question goes to the main model. A model picked by hand in the chat panel is still respected." />
        <div className="grid gap-4 lg:grid-cols-2">
          <ModelSelect label="Fast model (simple questions)" need="tools" value={draft.fastModel} def={defaults.fastModel} catalog={catalog} onChange={(v) => set({ fastModel: v })} />
          <ModelSelect label="Strong model (complex planning)" need="tools" value={draft.strongModel} def={defaults.strongModel} catalog={catalog} onChange={(v) => set({ strongModel: v })} />
        </div>
      </Card>

      <Card className="space-y-4">
        <div>
          <SectionTitle icon="checkSquare">Evaluation</SectionTitle>
          <p className="text-xs text-subtle">
            The evaluation model is the LLM-as-judge: it checks chat answers against the retrieved sources (the “Checked against sources” note under an answer) and grades the answer eval in Knowledge (RAG) → Evaluation. It must support structured (JSON schema) output.
          </p>
        </div>
        <ModelSelect label="Evaluation model" need="structured" value={draft.evalModel} def={defaults.evalModel} catalog={catalog} onChange={(v) => set({ evalModel: v })} />
        {sameVendor && (
          <p className="rounded-lg bg-warning-soft p-2 text-xs text-foreground">
            The evaluation model is from the same vendor as the main model ({vendorOf(draft.mainModel)}). A judge from a different vendor is less likely to share the main model&apos;s blind spots.
          </p>
        )}
        <Check checked={draft.judgeAnswers} onChange={(v) => set({ judgeAnswers: v })} label="Check every factual chat answer" hint="Off: saves one model call per factual answer, but unsupported claims are no longer flagged and Metrics gets no new judge verdicts." />
      </Card>

      <Card className="space-y-2">
        <SectionTitle icon="lock">Fixed models</SectionTitle>
        <p className="text-xs text-subtle">Not changeable here – set them with environment variables in <code>.env.local</code> and restart.</p>
        <ul className="divide-y divide-line text-xs">
          {(
            [
              ["Document reading (vision)", data.fixed.vision, "ELTERNPILOT_VISION_MODEL"],
              ["Helper (translation, web research)", data.fixed.helper, "ELTERNPILOT_CHEAP_MODEL"],
              ["Prompt-injection classifier", data.fixed.guard, "ELTERNPILOT_GUARD_MODEL"],
              ["Embeddings", data.fixed.embedding, "ELTERNPILOT_EMBED_MODEL"],
            ] as const
          ).map(([what, model, env]) => (
            <li key={env} className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 py-1.5">
              <span className="w-full sm:w-56 sm:shrink-0">{what}</span>
              <span className="break-all font-mono">{model}</span>
              <span className="break-all font-mono text-subtle sm:ml-auto">{env}</span>
            </li>
          ))}
        </ul>
        <Explainer title="Why can't the embedding model be switched here?">
          <p>Every chunk in the knowledge base was embedded with this model. Vectors from two different models cannot be compared, so changing it means re-embedding the whole knowledge base (<code>scripts/ingest.ts</code>).</p>
        </Explainer>
      </Card>

      {/* Sticky only on wide screens: below xl the floating “Ask ElternPilot” button sits in this corner. */}
      <div className={`z-10 flex flex-wrap items-center justify-end gap-2 rounded-card border bg-surface/95 p-3 shadow-md backdrop-blur xl:sticky xl:bottom-3 ${dirty ? "border-amber-300 dark:border-amber-900" : "border-line"}`}>
        <span className={`mr-auto inline-flex items-center gap-1.5 text-xs sm:mr-1 ${msg ? (msg.ok ? (justSaved ? "font-medium text-success" : "text-subtle") : "text-danger") : dirty ? "font-medium text-warning" : "text-subtle"}`} role="status">
          {msg?.ok && justSaved ? <Icon name="check" className="h-3.5 w-3.5" /> : !msg && dirty ? <span className="h-2 w-2 rounded-full bg-current" aria-hidden /> : null}
          {msg ? msg.text : !valid ? "A number is outside its allowed range." : dirty ? "Unsaved changes." : data.saved ? `Last changed${data.updatedBy ? ` by ${data.updatedBy}` : ""}${data.updatedAt ? ` on ${new Date(data.updatedAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}` : ""}.` : "Using the defaults."}
        </span>
        <Button
          variant="danger"
          disabled={busy || (isDefault && !data.saved)}
          onClick={() => {
            if (confirm("Reset all settings to the defaults? This applies to every user.")) send("DELETE", "Reset to the defaults.");
          }}
        >
          Reset to defaults
        </Button>
        <Button disabled={busy || !dirty} onClick={() => apply(data)}>
          Discard
        </Button>
        <Button variant="primary" disabled={busy || !dirty || !valid} onClick={() => send("PUT", "Saved. The new settings apply from the next message.")}>
          {busy ? "Saving…" : dirty ? "Save changes" : "Saved"}
        </Button>
      </div>
    </div>
  );
}

const field = "w-full rounded-lg border border-line-strong bg-surface px-2.5 py-1.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

/** Model dropdown: the models from lib/models.ts that can do this job, with prices. */
function ModelSelect({ label, value, def, need, catalog, onChange }: { label: string; value: string; def: string; need: "tools" | "structured"; catalog: Catalog; onChange: (id: string) => void }) {
  // offered: the listed models that can do this job, plus the built-in default and the model in use
  const options = catalog.models.filter((m) => (need === "tools" ? m.tools : m.structured) && (m.listed || m.id === value || m.id === def));
  const m = catalog.models.find((x) => x.id === value);
  // a model the catalog does not know at all (e.g. set with an environment variable) stays selectable too
  const unknown = [...new Set([value, def])].filter((x) => !options.some((o) => o.id === x));
  const id = `set-${label.replace(/\W+/g, "-").toLowerCase()}`;
  return (
    <div className="min-w-0">
      <label className="text-sm font-medium" htmlFor={id}>
        {label}
      </label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={`mt-1 ${field}`}>
        {unknown.map((x) => (
          <option key={x} value={x}>
            {x.split("/").pop()} · {x === def ? "default" : "not on the list"}
          </option>
        ))}
        {options.map((x: ModelInfo) => (
          <option key={x.id} value={x.id}>
            {x.label} · {price(x.inPrice)} / {price(x.outPrice)}
            {x.id === def ? " · default" : ""}
          </option>
        ))}
      </select>
      <p className="mt-1 text-xs text-subtle">
        <span className="break-all font-mono">{value}</span>
        {m ? (
          <>
            {" "}· {price(m.inPrice)} input / {price(m.outPrice)} output per 1M tokens · {ctx(m.context)} context · temperature {m.temperature ? "✓" : "✗"}
          </>
        ) : value === def ? (
          <> · the built-in default</>
        ) : (
          <> · not on the model list – calls may fail</>
        )}
        {value !== def && (
          <>
            {" "}· Default:{" "}
            <button type="button" className="font-medium text-primary hover:underline" onClick={() => onChange(def)} title="Use the default model">
              {def.split("/").pop()}
            </button>
          </>
        )}
      </p>
    </div>
  );
}

function NumberField({ label, hint, value, range, step, def, onChange }: { label: string; hint: string; value: number; range: readonly [number, number]; step: number; def: number; onChange: (v: number) => void }) {
  const [min, max] = range;
  const ok = inRange(value, range);
  const id = `set-${label.replace(/\W+/g, "-").toLowerCase()}`;
  return (
    <div>
      <label className="text-sm font-medium" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type="number"
        min={min}
        max={max}
        step={step}
        value={Number.isNaN(value) ? "" : value}
        onChange={(e) => onChange(e.target.value === "" ? NaN : Number(e.target.value))}
        // typing passes through out-of-range values ("1" on the way to "1200"), so the value is only corrected on leaving the field
        onBlur={() => !ok && onChange(Number.isNaN(value) ? def : Math.min(max, Math.max(min, Math.round(value))))}
        aria-invalid={!ok}
        className={`mt-1 ${field} ${ok ? "" : "border-danger"}`}
      />
      <p className="mt-1 text-xs text-subtle">
        {hint} Allowed: {min}–{max}.{value !== def && <> Default: {def}.</>}
      </p>
    </div>
  );
}

function Check({ checked, onChange, label, hint }: { checked: boolean; onChange: (v: boolean) => void; label: string; hint: string }) {
  return (
    <label className="flex cursor-pointer items-start gap-2 text-sm">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 h-4 w-4 accent-primary" />
      <span>
        <span className="font-medium">{label}</span>
        <span className="block text-xs text-subtle">{hint}</span>
      </span>
    </label>
  );
}

function SectionTitle({ icon, children }: { icon: IconName; children: React.ReactNode }) {
  return (
    <h3 className="flex items-center gap-2 text-section font-semibold">
      <Icon name={icon} className="text-primary" /> {children}
    </h3>
  );
}
