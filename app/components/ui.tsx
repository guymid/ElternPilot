"use client";
import React from "react";

export type Citation = { title: string; url: string; kind: string; section?: string };

export function KindBadge({ kind }: { kind: string }) {
  const map: Record<string, [string, string]> = {
    law: ["Law", "bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200"],
    official: ["Official", "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"],
    form: ["Form", "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200"],
    community: ["Experience", "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200"],
    private: ["Your data", "bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-950 dark:text-fuchsia-200"],
    upload: ["Your upload", "bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-950 dark:text-fuchsia-200"],
  };
  const [label, cls] = map[kind] ?? [kind, "bg-zinc-100 text-zinc-700"];
  return <span className={`inline-block rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${cls}`}>{label}</span>;
}

export function CiteChip({ id, c, n }: { id: string; c?: Citation; n: number }) {
  if (!c)
    return (
      <sup className="text-zinc-400" title={`Unknown source ${id}`}>
        [{n}]
      </sup>
    );
  const color = c.kind === "community" ? "border-amber-400 text-amber-700 dark:text-amber-300" : c.kind === "private" || c.kind === "upload" ? "border-fuchsia-400 text-fuchsia-700 dark:text-fuchsia-300" : "border-emerald-500 text-emerald-700 dark:text-emerald-300";
  return (
    <a href={c.url} target={c.url.startsWith("http") || c.url.startsWith("/api") ? "_blank" : undefined} rel="noreferrer" title={`${c.title}${c.section ? ` – ${c.section}` : ""}`} className={`mx-0.5 inline-flex items-center rounded border px-1 text-[10px] font-semibold no-underline align-super ${color}`}>
      {n}
    </a>
  );
}

/** Tiny, safe markdown renderer: paragraphs, bullets, **bold**, *italic*, `code`, [[citations]]. */
export function Markdown({ text, citations = {} }: { text: string; citations?: Record<string, Citation> }) {
  const order: string[] = [];
  const numberOf = (id: string) => {
    let i = order.indexOf(id);
    if (i < 0) {
      order.push(id);
      i = order.length - 1;
    }
    return i + 1;
  };
  const inline = (s: string, key: string): React.ReactNode[] => {
    const out: React.ReactNode[] = [];
    const re = /(\[\[[^\]]+\]\]|\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|https?:\/\/[^\s)]+)/g;
    let last = 0;
    let m: RegExpExecArray | null;
    let i = 0;
    while ((m = re.exec(s))) {
      if (m.index > last) out.push(s.slice(last, m.index));
      const t = m[0];
      const k = `${key}-${i++}`;
      if (t.startsWith("[[")) {
        const id = t.slice(2, -2).trim();
        out.push(<CiteChip key={k} id={id} c={citations[id]} n={numberOf(id)} />);
      } else if (t.startsWith("**")) out.push(<strong key={k}>{t.slice(2, -2)}</strong>);
      else if (t.startsWith("`")) out.push(<code key={k} className="rounded bg-zinc-100 px-1 text-[0.9em] dark:bg-zinc-800">{t.slice(1, -1)}</code>);
      else if (t.startsWith("http"))
        out.push(
          <a key={k} href={t} target="_blank" rel="noreferrer" className="text-sky-700 underline dark:text-sky-300">
            {t.replace(/^https?:\/\//, "").slice(0, 40)}
          </a>,
        );
      else out.push(<em key={k}>{t.slice(1, -1)}</em>);
      last = m.index + t.length;
    }
    if (last < s.length) out.push(s.slice(last));
    return out;
  };
  const blocks = text.split(/\n{2,}/);
  const sources = () =>
    order.length ? (
      <div className="mt-2 border-t border-zinc-200 pt-1.5 text-[11px] text-zinc-500 dark:border-zinc-700">
        {order.map((id, i) => {
          const c = citations[id];
          return (
            <div key={id} className="flex items-start gap-1.5 py-0.5">
              <span className="font-semibold">{i + 1}.</span>
              {c ? <KindBadge kind={c.kind} /> : null}
              {c ? (
                <a href={c.url} target="_blank" rel="noreferrer" className="hover:underline">
                  {c.title}
                  {c.section ? <span className="text-zinc-400"> – {c.section.slice(0, 60)}</span> : null}
                </a>
              ) : (
                <span>{id}</span>
              )}
            </div>
          );
        })}
      </div>
    ) : null;
  const rendered = blocks.map((b, bi) => {
    const lines = b.split("\n");
    if (lines.every((l) => /^\s*([-•*]|\d+\.)\s+/.test(l) || !l.trim()))
      return (
        <ul key={bi} className="my-1 list-disc space-y-0.5 pl-5">
          {lines.filter((l) => l.trim()).map((l, li) => (
            <li key={li}>{inline(l.replace(/^\s*([-•*]|\d+\.)\s+/, ""), `${bi}-${li}`)}</li>
          ))}
        </ul>
      );
    if (/^#{1,4}\s/.test(b)) return <p key={bi} className="mt-2 font-semibold">{inline(b.replace(/^#+\s/, ""), `${bi}`)}</p>;
    return (
      <p key={bi} className="my-1">
        {lines.map((l, li) => (
          <React.Fragment key={li}>
            {li > 0 && <br />}
            {inline(l, `${bi}-${li}`)}
          </React.Fragment>
        ))}
      </p>
    );
  });
  return (
    <div className="text-sm leading-relaxed">
      {rendered}
      {sources()}
    </div>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 ${className}`}>{children}</div>;
}

export function Button({ children, onClick, variant = "secondary", disabled, className = "", title, type = "button" }: { children: React.ReactNode; onClick?: () => void; variant?: "primary" | "secondary" | "ghost" | "danger"; disabled?: boolean; className?: string; title?: string; type?: "button" | "submit" }) {
  const v = {
    primary: "bg-teal-700 text-white hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500",
    secondary: "border border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800",
    ghost: "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800",
    danger: "border border-red-300 text-red-700 hover:bg-red-50 dark:border-red-800 dark:text-red-300 dark:hover:bg-red-950",
  }[variant];
  return (
    <button type={type} title={title} disabled={disabled} onClick={onClick} className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${v} ${className}`}>
      {children}
    </button>
  );
}

export function Explainer({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group rounded-lg border border-violet-200 bg-violet-50/60 px-3 py-2 text-sm dark:border-violet-900 dark:bg-violet-950/30">
      <summary className="cursor-pointer select-none font-medium text-violet-800 dark:text-violet-300">💡 {title}</summary>
      <div className="mt-1.5 space-y-1.5 text-zinc-700 dark:text-zinc-300">{children}</div>
    </details>
  );
}

export const fmtUSD = (x?: number) => (x === undefined || x === null ? "–" : x < 0.01 ? `$${x.toFixed(5)}` : `$${x.toFixed(3)}`);
export const fmtEUR = (x: number) => x.toLocaleString("en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
