"use client";
import type { FieldDef } from "@/lib/form/types";
import { ibanValid } from "@/lib/form/checks";
import { displayValue, normalizeValue, type FieldOrigin } from "@/lib/form/autofill";
import { isEmpty } from "@/lib/form/engine";
import { demoValueFor, taxIdValid } from "@/lib/form/demo";
import { Icon, type IconName } from "./ui";

type Choice = { value: unknown; label: string; origin: FieldOrigin; current: boolean };

const ORIGIN_ICON: Record<string, IconName> = { upload: "file", copied: "reset", agent: "bot", you: "pencil", demo: "flask" };

/** Small label under a field saying where its value came from (with a link to the document). */
export function OriginBadge({ origin }: { origin: FieldOrigin }) {
  if (origin.kind === "you") return null;
  if (origin.kind === "demo")
    return (
      <div className="text-xs">
        <span className="rounded-full bg-violet-50 px-2 py-0.5 text-violet-800 dark:bg-violet-950 dark:text-violet-300"><Icon name="flask" className="mr-1 inline h-3.5 w-3.5 align-[-2px]" />{origin.label}</span>
      </div>
    );
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-xs text-teal-800 dark:text-teal-300" title={origin.at ? `Filled ${new Date(origin.at).toLocaleString()}` : undefined}>
      <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2 py-0.5 dark:bg-teal-950">
        {ORIGIN_ICON[origin.kind] ? <Icon name={ORIGIN_ICON[origin.kind]} className="h-3.5 w-3.5" /> : null} Pre-filled: {origin.label}
      </span>
      {origin.uploadIds?.map((id, i) => (
        <a key={id} href={`/api/upload?id=${id}`} target="_blank" rel="noreferrer" className="underline">
          view document{origin.uploadIds!.length > 1 ? ` ${i + 1}` : ""}
        </a>
      ))}
      {origin.kind === "copied" ? <span className="text-zinc-500">· follows the original until you change it</span> : null}
      <span className="text-zinc-500">· please check</span>
    </div>
  );
}

/** Dropdown shown when several different values are known for a field (or one that was not certain enough to pre-fill). */
function ChoicePicker({ field, choices, onChoose }: { field: FieldDef; choices: Choice[]; onChoose: (v: unknown, o: FieldOrigin) => void }) {
  const cur = choices.findIndex((c) => c.current);
  const many = choices.length > 1;
  return (
    <div className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs dark:border-amber-800 dark:bg-amber-950/40">
      <label className="mb-1 block font-medium text-amber-900 dark:text-amber-200">
        {many ? `⚠ ${choices.length} different values are known for this field – choose one:` : "Suggested value (not certain enough to pre-fill) – choose it to use it:"}
      </label>
      <select
        className="w-full rounded border border-amber-300 bg-white px-2 py-1.5 text-sm dark:border-amber-800 dark:bg-zinc-950"
        value={cur >= 0 ? String(cur) : ""}
        onChange={(e) => {
          const c = choices[Number(e.target.value)];
          if (c && !c.current) onChoose(c.value, c.origin);
        }}
      >
        {cur < 0 ? <option value="">– choose a value –</option> : null}
        {choices.map((c, i) => (
          <option key={i} value={i}>
            {displayValue(field, c.value)} — {c.current ? `current (${c.label})` : c.label}
          </option>
        ))}
      </select>
    </div>
  );
}

const DEMO_ORIGIN: FieldOrigin = { kind: "demo", label: "Demo data – a made-up but valid number. Replace it with your own before submitting." };

type Sibling = { name?: string; birthDate?: string; disabilityDegree?: string };

/** True when the field holds a usable value: not empty, in the right format and (tax ID, IBAN) passing the check digits. */
function hasValidValue(field: FieldDef, value: unknown): boolean {
  if (isEmpty(value) || (typeof value === "string" && !value.trim())) return false;
  const n = normalizeValue(field, value);
  if (!n.ok) return false;
  if (field.type === "taxid") return taxIdValid(String(n.value));
  if (field.type === "iban") return ibanValid(String(n.value));
  return true;
}

const inputCls =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 dark:border-zinc-700 dark:bg-zinc-950";

export function FieldInput({
  field,
  value,
  onChange,
  fieldKey,
  proposal,
  origin,
  choices = [],
  onChoose,
}: {
  field: FieldDef;
  value: unknown;
  onChange: (v: unknown) => void;
  fieldKey: string;
  proposal?: React.ReactNode;
  origin?: FieldOrigin;
  choices?: Choice[];
  onChoose?: (v: unknown, o: FieldOrigin) => void;
}) {
  const id = `f-${fieldKey}`;
  // mandatory fields without a valid value get a red star and a faint red background
  const missing = !!field.required && !hasValidValue(field, value);
  const cls = missing ? inputCls.replace("bg-white", "bg-red-50").replace("dark:bg-zinc-950", "dark:bg-red-950/30") : inputCls;
  const v = value ?? "";
  let control: React.ReactNode;
  let warn: string | null = null;

  switch (field.type) {
    case "select":
      control =
        (field.options?.length ?? 0) <= 4 ? (
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-labelledby={`${id}-l`}>
            {field.options!.map((o) => (
              <label key={o.value} title={o.de} className={`cursor-pointer rounded-lg border px-3 py-1.5 text-sm transition ${v === o.value ? "border-teal-600 bg-teal-50 font-medium text-teal-900 dark:bg-teal-950 dark:text-teal-100" : "border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800"}`}>
                <input type="radio" className="sr-only" name={id} checked={v === o.value} onChange={() => onChange(o.value)} />
                {o.label}
              </label>
            ))}
          </div>
        ) : (
          <select id={id} className={cls} value={String(v)} onChange={(e) => onChange(e.target.value)}>
            <option value="">– please choose –</option>
            {field.options!.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
                {o.de ? `  (${o.de})` : ""}
              </option>
            ))}
          </select>
        );
      break;
    case "multiselect": {
      const arr = Array.isArray(v) ? (v as string[]) : [];
      control = (
        <div className="grid gap-1.5">
          {field.options!.map((o) => (
            <label key={o.value} className="flex cursor-pointer items-start gap-2 text-sm">
              <input type="checkbox" className="mt-0.5 accent-teal-700" checked={arr.includes(o.value)} onChange={(e) => onChange(e.target.checked ? [...arr, o.value] : arr.filter((x) => x !== o.value))} />
              <span>
                {o.label}
                {o.de ? <span className="block text-xs text-zinc-500">{o.de}</span> : null}
              </span>
            </label>
          ))}
        </div>
      );
      break;
    }
    case "date":
      control = <input id={id} type="date" className={cls} value={String(v)} onChange={(e) => onChange(e.target.value)} />;
      break;
    case "number":
      control = <input id={id} type="number" inputMode="decimal" className={cls} value={String(v)} onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))} placeholder={field.placeholder} />;
      break;
    case "taxid": {
      const digits = String(v).replace(/\D/g, "");
      if (digits && digits.length !== 11) warn = `${digits.length}/11 digits`;
      else if (digits && !taxIdValid(digits)) warn = "Tax ID check digit is not valid";
      control = <input id={id} className={`${cls} font-mono tracking-widest`} maxLength={14} value={String(v)} onChange={(e) => onChange(e.target.value.replace(/[^\d ]/g, ""))} placeholder="12 345 678 901" />;
      break;
    }
    case "iban": {
      const clean = String(v).replace(/\s/g, "").toUpperCase();
      if (clean.length > 10 && !ibanValid(clean)) warn = "IBAN checksum is not valid";
      control = <input id={id} className={`${cls} font-mono uppercase tracking-wider`} value={String(v)} onChange={(e) => onChange(e.target.value.toUpperCase())} placeholder="DE00 0000 0000 0000 0000 00" />;
      break;
    }
    case "textarea":
      control = <textarea id={id} className={cls} rows={3} value={String(v)} onChange={(e) => onChange(e.target.value)} />;
      break;
    case "siblings": {
      const list = (Array.isArray(v) ? v : []) as Sibling[];
      const upd = (i: number, patch: Partial<Sibling>) => onChange(list.map((s, j) => (j === i ? { ...s, ...patch } : s)));
      control = (
        <div className="space-y-2">
          {list.map((s, i) => (
            <div key={i} className="grid grid-cols-1 gap-2 rounded-lg border border-zinc-200 p-2 sm:grid-cols-[2fr_1.3fr_0.8fr_auto] dark:border-zinc-800">
              <input className={cls} placeholder="Last name, first name(s)" value={s.name ?? ""} onChange={(e) => upd(i, { name: e.target.value })} />
              <input className={cls} type="date" value={s.birthDate ?? ""} onChange={(e) => upd(i, { birthDate: e.target.value })} />
              <input className={cls} placeholder="GdB (opt.)" value={s.disabilityDegree ?? ""} onChange={(e) => upd(i, { disabilityDegree: e.target.value })} />
              <button className="text-sm text-red-600" onClick={() => onChange(list.filter((_, j) => j !== i))}>
                Remove
              </button>
            </div>
          ))}
          {list.length < 3 && (
            <button className="text-sm font-medium text-teal-700 dark:text-teal-400" onClick={() => onChange([...list, {}])}>
              + Add sibling
            </button>
          )}
        </div>
      );
      break;
    }
    default:
      control = <input id={id} className={cls} value={String(v)} onChange={(e) => onChange(e.target.value)} placeholder={field.placeholder} />;
  }

  // choice buttons and checkbox lists have no box of their own: put them on a faint red panel instead
  if (missing && (field.type === "multiselect" || (field.type === "select" && (field.options?.length ?? 0) <= 4)))
    control = <div className="rounded-lg bg-red-50 p-2 dark:bg-red-950/30">{control}</div>;

  // no demo button once the field was pre-filled from a document, another field or the agent
  const prefilled = !!origin && origin.kind !== "you" && origin.kind !== "demo";
  const demo = onChoose && !prefilled ? demoValueFor(field) : undefined;
  if (demo !== undefined)
    control = (
      <div className="flex gap-2">
        <div className="min-w-0 flex-1">{control}</div>
        <button
          type="button"
          onClick={() => onChoose!(demoValueFor(field), DEMO_ORIGIN)}
          className="shrink-0 rounded-lg border border-violet-300 px-2.5 text-xs font-medium text-violet-700 hover:bg-violet-50 dark:border-violet-800 dark:text-violet-300 dark:hover:bg-violet-950"
          title="Fill in a made-up number that passes the validity check – for demonstrations only, not for a real application"
        >
          <span className="inline-flex items-center gap-1"><Icon name="flask" className="h-3.5 w-3.5" /> Add demo data</span>
        </button>
      </div>
    );

  return (
    <div className="space-y-1.5">
      <label id={`${id}-l`} htmlFor={id} className="block text-sm font-medium text-zinc-800 dark:text-zinc-100">
        {field.label}
        {missing ? <span className="ml-0.5 text-red-600">*</span> : null}
        {field.estimateOnly ? <span className="ml-2 rounded bg-zinc-100 px-1.5 py-0.5 text-[11px] font-semibold uppercase text-zinc-500 dark:bg-zinc-800">estimate only – not printed</span> : null}
      </label>
      {field.de ? <div className="-mt-1 text-xs italic text-zinc-500">Form: „{field.de}“</div> : null}
      {control}
      {origin ? <OriginBadge origin={origin} /> : null}
      {onChoose && (choices.length > 1 || (choices.length === 1 && !choices[0].current)) ? <ChoicePicker field={field} choices={choices} onChoose={onChoose} /> : null}
      {warn ? <div className="text-xs text-amber-700 dark:text-amber-400">⚠ {warn}</div> : null}
      {field.help ? <div className="text-xs text-zinc-500 dark:text-zinc-400">{field.help}</div> : null}
      {proposal}
    </div>
  );
}
