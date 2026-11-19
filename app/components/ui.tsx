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
  return <span className={`inline-block rounded px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${cls}`}>{label}</span>;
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
    <a href={c.url} target={c.url.startsWith("http") || c.url.startsWith("/api") ? "_blank" : undefined} rel="noreferrer" title={`${c.title}${c.section ? ` – ${c.section}` : ""}`} className={`mx-0.5 inline-flex items-center rounded border px-1 text-[11px] font-semibold no-underline align-super ${color}`}>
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
      <div className="mt-2 border-t border-zinc-200 pt-1.5 text-xs text-zinc-500 dark:border-zinc-700">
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

export function Card({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <div id={id} className={`rounded-card border border-line bg-surface p-5 shadow-card ${className}`}>
      {children}
    </div>
  );
}

export function Button({ children, onClick, variant = "secondary", disabled, className = "", title, type = "button" }: { children: React.ReactNode; onClick?: () => void; variant?: "primary" | "secondary" | "ghost" | "danger"; disabled?: boolean; className?: string; title?: string; type?: "button" | "submit" }) {
  const v = {
    primary: "bg-primary text-white hover:bg-primary-hover dark:text-zinc-950",
    secondary: "border border-line-strong bg-surface text-foreground hover:bg-surface-sunken",
    ghost: "text-muted hover:bg-surface-sunken hover:text-foreground",
    danger: "border border-red-300 text-danger hover:bg-danger-soft dark:border-red-800",
  }[variant];
  return (
    <button type={type} title={title} disabled={disabled} onClick={onClick} className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${v} ${className}`}>
      {children}
    </button>
  );
}

/** Loading placeholder blocks. */
export function Skeleton({ lines = 3, className = "" }: { lines?: number; className?: string }) {
  return (
    <div className={`animate-pulse space-y-2 ${className}`} aria-hidden>
      {Array.from({ length: lines }, (_, i) => (
        <div key={i} className="h-3 rounded bg-surface-sunken" style={{ width: `${90 - ((i * 17) % 40)}%` }} />
      ))}
    </div>
  );
}

/** Friendly "nothing here yet" message. */
export function EmptyState({ icon = "inbox", title, children }: { icon?: IconName; title: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-line-strong px-4 py-8 text-center">
      <Icon name={icon} className="h-6 w-6 text-subtle" />
      <div className="text-sm font-medium">{title}</div>
      {children ? <div className="max-w-sm text-sm text-muted">{children}</div> : null}
    </div>
  );
}

// Minimal stroke icon set (24×24, 2px stroke, round caps) so the UI does not depend on emoji rendering.
const ICONS = {
  form: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4",
  calendar: "M8 3v4M16 3v4M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z",
  paperclip: "M21 11.5l-8.5 8.5a5 5 0 0 1-7-7L14 4.5a3.3 3.3 0 0 1 4.7 4.7L10.2 17.7a1.7 1.7 0 0 1-2.4-2.4L15.5 7.6",
  review: "M9 12l2 2 4-4M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z",
  book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M19 19v2H6",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  shield: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z",
  lock: "M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3",
  settings: "M4 6h9M17 6h3M15 4v4M4 12h3M11 12h9M9 10v4M4 18h11M19 18h1M17 16v4",
  learn: "M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5",
  cpu: "M7 7h10v10H7zM10 2v3M14 2v3M10 19v3M14 19v3M2 10h3M2 14h3M19 10h3M19 14h3",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  chevronDown: "M6 9l6 6 6-6",
  chevronLeft: "M15 6l-6 6 6 6",
  chevronRight: "M9 6l6 6-6 6",
  check: "M5 12l5 5 9-10",
  alert: "M12 9v4M12 17h.01M10.3 3.9L2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  bot: "M12 3v3M5 8h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zM9 13h.01M15 13h.01M9 16h6",
  x: "M6 6l12 12M18 6L6 18",
  panelClose: "M4 4h16v16H4zM15 4v16M10 10l2 2-2 2",
  panelOpen: "M4 4h16v16H4zM15 4v16M12 10l-2 2 2 2",
  skip: "M5 12h11M12 7l5 5-5 5M20 5v14",
  help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 0 1 4.9.8c0 1.7-2.4 2.2-2.4 3.7M12 17h.01",
  inbox: "M3 13l3-8h12l3 8v6H3zM3 13h5l1 2h6l1-2h5",
  sparkles: "M12 3l1.8 4.7L18.5 9.5 13.8 11.3 12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z",
  logout: "M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10",
  reset: "M4 4v6h6M20 12a8 8 0 0 1-14.5 4.7M4 10a8 8 0 0 1 14.5-2.7",
  flask: "M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3",
  euro: "M17 6a7 7 0 1 0 0 12M4 10h9M4 14h9",
  flag: "M5 21V4h11l-2 4 2 4H5",
  print: "M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z",
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z",
  message: "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z",
  file: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5",
  pencil: "M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4",
  plus: "M12 5v14M5 12h14",
  square: "M5 5h14v14H5z",
  checkSquare: "M5 5h14v14H5zM8.5 12l2.5 2.5 4.5-5",
  xCircle: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9 9l6 6M15 9l-6 6",
  send: "M4 12h16M14 6l6 6-6 6",
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({ name, className = "", title }: { name: IconName; className?: string; title?: string }) {
  // Default to 16px unless the caller sets its own height; width/height attributes keep it small even before CSS loads.
  const size = /(^|\s)h-/.test(className) ? "" : "h-4 w-4 ";
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${size}${className}`} aria-hidden={title ? undefined : true} role={title ? "img" : undefined}>
      {title ? <title>{title}</title> : null}
      <path d={ICONS[name]} />
    </svg>
  );
}

export function Explainer({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group rounded-lg border border-violet-200 bg-violet-50/60 px-3 py-2 text-sm dark:border-violet-900 dark:bg-violet-950/30">
      <summary className="flex cursor-pointer select-none items-center gap-1.5 font-medium text-violet-800 dark:text-violet-300"><Icon name="bulb" className="h-4 w-4" /> {title}</summary>
      <div className="mt-1.5 space-y-1.5 text-zinc-700 dark:text-zinc-300">{children}</div>
    </details>
  );
}

export const fmtUSD = (x?: number) => (x === undefined || x === null ? "–" : x < 0.01 ? `$${x.toFixed(5)}` : `$${x.toFixed(3)}`);
export const fmtEUR = (x: number) => x.toLocaleString("en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
