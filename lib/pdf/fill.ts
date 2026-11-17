import { promises as fs } from "fs";
import path from "path";
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import fieldmap from "./fieldmap.json";
import type { Answers, ParentKey } from "../form/types";
import { pdfPages, pdfValues } from "./values";

export const FORM_PDF = path.join(process.cwd(), "rag", "forms", "antrag-elterngeld-hessen-2025.pdf");

type Item =
  | { p: number; k: "text"; v: string; x: number; y: number; size: number }
  | { p: number; k: "check"; v: string; cx: number; cy: number; w: number }
  | { p: number; k: "cells"; v: string; y: number; centers: number[] }
  | { p: number; k: "grid"; v: string; rows: Record<string, number>; cols: Record<string, number> }
  | { p: number; k: "strike"; v: string; x0: number; x1: number; y: number };

const INK = rgb(0.05, 0.15, 0.55); // blue "pen" so filled values stand out

/** Replace characters Helvetica (WinAnsi) cannot encode. */
function safe(font: PDFFont, text: string): string {
  let out = "";
  for (const ch of text) {
    try {
      font.encodeText(ch);
      out += ch;
    } catch {
      const base = ch.normalize("NFD").replace(/[̀-ͯ]/g, "");
      try {
        font.encodeText(base);
        out += base;
      } catch {
        out += "?";
      }
    }
  }
  return out;
}

function drawFitted(page: PDFPage, font: PDFFont, text: string, x: number, yTop: number, size: number, maxWidth = 590 - x) {
  const t = safe(font, text);
  let s = size;
  while (s > 5 && font.widthOfTextAtSize(t, s) > maxWidth) s -= 0.5;
  page.drawText(t, { x, y: page.getHeight() - yTop, size: s, font, color: INK });
}

export interface FillResult {
  bytes: Uint8Array;
  pages: number[];
  filled: number;
  manual: string[];
}

export async function fillApplication(a: Answers, parent: ParentKey): Promise<FillResult> {
  const src = await PDFDocument.load(await fs.readFile(FORM_PDF), { ignoreEncryption: true });
  const out = await PDFDocument.create();
  out.setTitle(`Antrag auf Elterngeld – ${parent === "A" ? "Elternteil 1" : "Elternteil 2"}`);
  out.setCreator("ElternPilot (learning project)");
  const pages = pdfPages(a, parent);
  const copied = await out.copyPages(src, pages.map((p) => p - 1));
  const pageByNo = new Map<number, PDFPage>();
  copied.forEach((pg, i) => {
    out.addPage(pg);
    pageByNo.set(pages[i], pg);
  });
  const font = await out.embedFont(StandardFonts.Helvetica);
  const bold = await out.embedFont(StandardFonts.HelveticaBold);
  const { values, grid } = pdfValues(a, parent);
  let filled = 0;

  for (const it of fieldmap.items as Item[]) {
    const page = pageByNo.get(it.p);
    if (!page) continue;
    const H = page.getHeight();
    if (it.k === "text") {
      const val = values[it.v];
      if (typeof val !== "string" || !val.trim()) continue;
      drawFitted(page, font, val, it.x, it.y, it.size);
      filled++;
    } else if (it.k === "check") {
      if (values[it.v] !== true) continue;
      const size = 9;
      const w = bold.widthOfTextAtSize("X", size);
      page.drawText("X", { x: it.cx - w / 2, y: H - it.cy - size * 0.36, size, font: bold, color: INK });
      filled++;
    } else if (it.k === "cells") {
      const val = values[it.v];
      if (typeof val !== "string" || !val) continue;
      [...val].slice(0, it.centers.length).forEach((ch, i) => {
        const c = safe(font, ch);
        const w = font.widthOfTextAtSize(c, 10);
        page.drawText(c, { x: it.centers[i] - w / 2, y: H - it.y, size: 10, font, color: INK });
      });
      filled++;
    } else if (it.k === "grid") {
      for (const [lmStr, row] of Object.entries(grid)) {
        const cy = it.rows[lmStr];
        if (cy === undefined) continue;
        for (const kind of ["BEG", "EGP", "PB"] as const) {
          if (!row[kind]) continue;
          const w = bold.widthOfTextAtSize("X", 9);
          page.drawText("X", { x: it.cols[kind] - w / 2, y: H - cy - 3.2, size: 9, font: bold, color: INK });
        }
        if (row.H) {
          const w = font.widthOfTextAtSize(row.H, 8.5);
          page.drawText(row.H, { x: it.cols.H - w / 2, y: H - cy - 3, size: 8.5, font, color: INK });
        }
        filled++;
      }
    } else if (it.k === "strike") {
      if (values[it.v] !== true) continue;
      page.drawLine({ start: { x: it.x0, y: H - it.y }, end: { x: it.x1, y: H - it.y }, thickness: 0.9, color: INK });
    }
  }

  const manual = ["Signatures of BOTH parents on page 7 (by hand)"];
  if (pages.includes(23)) manual.push("Employer certificate (pages 23–24): to be completed and signed by your employer");
  if (pages.includes(14) || pages.includes(19)) manual.push("Anlage G/GuN part B (social insurance and church tax deductions) – please complete by hand");
  if (pages.includes(12) || pages.includes(18)) manual.push("Attach all payslips of the 12-month assessment period");

  const bytes = await out.save();
  return { bytes, pages, filled, manual };
}
