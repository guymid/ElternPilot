"use client";
// Shows a knowledge-base passage in ENGLISH by default (AI translation, cached on the server) with a button to
// switch to the German original. Translations are requested only when the passage scrolls into view, and
// requests from the same moment are batched into one call.
import { useEffect, useRef, useState } from "react";

export type Translation = { text: string; section?: string; same?: boolean };

const cache = new Map<string, Translation | null>(); // null = not available (private item, error)
const waiting = new Map<string, ((t: Translation | null) => void)[]>();
const queue: string[] = [];
let timer: ReturnType<typeof setTimeout> | null = null;

async function flush() {
  timer = null;
  const ids = queue.splice(0, 12);
  if (queue.length) timer = setTimeout(flush, 0);
  let got: Record<string, Translation> = {};
  try {
    const r = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids }),
    });
    got =
      ((await r.json()) as { translations?: Record<string, Translation> })
        .translations ?? {};
  } catch {
    // network error → show the original
  }
  for (const id of ids) {
    const t = got[id] ?? null;
    cache.set(id, t);
    for (const cb of waiting.get(id) ?? []) cb(t);
    waiting.delete(id);
  }
}

function requestTranslation(id: string): Promise<Translation | null> {
  if (cache.has(id)) return Promise.resolve(cache.get(id)!);
  return new Promise((resolve) => {
    const list = waiting.get(id);
    if (list) return void list.push(resolve);
    waiting.set(id, [resolve]);
    queue.push(id);
    if (!timer) timer = setTimeout(flush, 60);
  });
}

export function SourceText({
  id,
  text,
  section,
  textClassName = "",
  className = "",
}: {
  id: string; // chunk id in the public knowledge base
  text: string; // German original (or a preview of it)
  section?: string; // German section heading – shown (translated) above the text when given
  textClassName?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [tr, setTr] = useState<Translation | null | undefined>(() =>
    cache.get(id),
  );
  const [german, setGerman] = useState(false);

  useEffect(() => {
    if (tr !== undefined || !ref.current) return;
    let alive = true;
    const el = ref.current;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      requestTranslation(id).then((t) => alive && setTr(t));
    });
    io.observe(el);
    return () => {
      alive = false;
      io.disconnect();
    };
  }, [id, tr]);

  const showEn = !german && tr && !tr.same;
  const shownSection = showEn ? (tr.section ?? section) : section;
  return (
    <div ref={ref} className={className}>
      {shownSection || tr === undefined || (tr && !tr.same) ? (
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-zinc-500">
          {shownSection ? (
            <span className="font-medium text-zinc-600 dark:text-zinc-400">
              {shownSection.slice(0, 120)}
            </span>
          ) : null}
          <span className="ml-auto flex items-center gap-1.5">
            {tr === undefined ? (
              <span className="animate-pulse">translating…</span>
            ) : null}
            {tr && !tr.same ? (
              <>
                <span>
                  {german ? "German original" : "English · AI translation"}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setGerman((g) => !g);
                  }}
                  className="rounded border border-zinc-300 px-1.5 py-px font-medium text-teal-700 hover:border-teal-500 dark:border-zinc-600 dark:text-teal-400"
                  title={
                    german
                      ? "Show the English translation"
                      : "Show the original German text"
                  }
                >
                  {german ? "Show English" : "Show German original"}
                </button>
              </>
            ) : null}
          </span>
        </div>
      ) : null}
      <p
        className={`mt-0.5 whitespace-pre-line ${textClassName}`}
        lang={showEn ? "en" : "de"}
      >
        {showEn ? tr.text : text}
      </p>
    </div>
  );
}
