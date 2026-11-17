import * as cheerio from "cheerio";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import type { SourceDef } from "./sources";

export interface RawChunk {
  text: string;
  section?: string;
  page?: number;
  url: string;
}

const splitter = new RecursiveCharacterTextSplitter({ chunkSize: 1100, chunkOverlap: 150, separators: ["\n\n", "\n", ". ", " ", ""] });

const clean = (s: string) =>
  s
    .replace(/­/g, "")
    .replace(/[ \t ]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

/** HTML → sections (by headings) → chunks. */
export async function chunkHtml(html: string, src: SourceDef): Promise<RawChunk[]> {
  const $ = cheerio.load(html);
  if (src.id === "beeg") return chunkBeeg($, src);
  $("script, style, noscript, svg, nav, footer, header, form, aside, iframe, button, [role=navigation], .cookie, #cookie, .breadcrumb").remove();
  const root = $("main").length ? $("main").first() : $("article").length ? $("article").first() : $("body");
  const sections: { heading: string; lines: string[] }[] = [{ heading: $("title").text().trim(), lines: [] }];
  root.find("h1, h2, h3, h4, p, li, td, dt, dd, blockquote, pre").each((_, el) => {
    const tag = (el as { tagName?: string }).tagName?.toLowerCase() ?? "";
    // skip nested duplicates (li inside li etc.)
    if ($(el).parents("li, td, blockquote").length && tag !== "h1" && tag !== "h2" && tag !== "h3") return;
    const t = clean($(el).text());
    if (!t) return;
    if (/^h[1-4]$/.test(tag)) sections.push({ heading: t.slice(0, 160), lines: [] });
    else sections[sections.length - 1].lines.push(tag === "li" ? `• ${t}` : t);
  });
  const out: RawChunk[] = [];
  for (const s of sections) {
    const body = s.lines.join("\n");
    if (body.length < 80) continue;
    for (const piece of await splitter.splitText(body)) out.push({ text: piece, section: s.heading, url: src.url });
  }
  return out;
}

function chunkBeeg($: cheerio.CheerioAPI, src: SourceDef): Promise<RawChunk[]> {
  const tasks: Promise<RawChunk[]>[] = [];
  $(".jnnorm").each((_, el) => {
    const bez = clean($(el).find(".jnenbez").first().text());
    const title = clean($(el).find(".jnentitel").first().text());
    const body = clean($(el).find(".jurAbsatz").map((__, p) => $(p).text()).get().join("\n"));
    if (!bez.startsWith("§") || body.length < 40) return;
    const slug = bez.replace(/§\s*/, "").replace(/\s+/g, "").toLowerCase();
    const url = `https://www.gesetze-im-internet.de/beeg/__${slug}.html`;
    tasks.push(splitter.splitText(body).then((pieces) => pieces.map((text) => ({ text, section: `${bez} ${title}`, url }))));
  });
  return Promise.all(tasks).then((x) => x.flat());
}

/** PDF → per-page chunks (so citations can deep-link with #page=N). */
export async function chunkPdf(data: Uint8Array, src: SourceDef): Promise<RawChunk[]> {
  const { extractText, getDocumentProxy } = await import("unpdf");
  const pdf = await getDocumentProxy(data);
  const { text } = await extractText(pdf, { mergePages: false });
  const pages = text as string[];
  const out: RawChunk[] = [];
  for (let i = 0; i < pages.length; i++) {
    const body = clean(pages[i]);
    if (body.length < 60) continue;
    const firstLine = body.split("\n").find((l) => l.trim().length > 8)?.slice(0, 100);
    for (const piece of await splitter.splitText(body)) out.push({ text: piece, page: i + 1, section: `Page ${i + 1}${firstLine ? ` – ${firstLine}` : ""}`, url: `${src.url}#page=${i + 1}` });
  }
  return out;
}

/** Plain text (e.g. user notes) → chunks */
export async function chunkText(text: string, url: string, section?: string): Promise<RawChunk[]> {
  return (await splitter.splitText(clean(text))).map((t) => ({ text: t, url, section }));
}
